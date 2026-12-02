"""Bake original, seeded spherical materials and the matching orthographic discovery art.

Optional offline authoring tool. Run with numpy, scipy and Pillow. No network inputs.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates

OUTPUT = Path(__file__).resolve().parents[1] / "public" / "galaxy" / "planets"
WIDTH, HEIGHT = 1024, 512
u, v = np.meshgrid((np.arange(WIDTH) + 0.5) / WIDTH, (np.arange(HEIGHT) + 0.5) / HEIGHT)
longitude = (u - 0.5) * (2 * np.pi)
latitude = (0.5 - v) * np.pi
sphere = np.array([np.cos(latitude) * np.sin(longitude), np.sin(latitude), np.cos(latitude) * np.cos(longitude)])

def basis(seed):
    generator = np.random.default_rng(seed)
    cube = generator.normal(size=(48, 48, 48)).astype(np.float32)
    def noise(freq, pos=sphere, offset=0):
        return map_coordinates(cube, pos * freq + (18.4 + offset), order=1, mode="grid-wrap", prefilter=False)
    def terrain(freq, pos=sphere, offset=0, octaves=5):
        return sum(noise(freq * (2.07 ** level), pos, offset + level * 6.25) * 0.52 ** level
                   for level in range(octaves))
    return generator, noise, terrain

def ramp(values, stops, colors):
    return np.stack([np.interp(values, stops, [c[i] for c in colors]) for i in range(3)], axis=-1)

def mix(a, b, weight):
    return a * (1 - weight[..., None]) + b * weight[..., None]

def saturate(x):
    return np.clip(x, 0, 1)

def rocky_relief(surface, strength):
    y, x = np.gradient(surface)
    return np.clip((-.75 * x - .6 * y) * strength, -.22, .22)

def routes():
    _, noise, terrain = basis(15127)
    warped = sphere + np.array([terrain(1.6, offset=j*5) for j in (1,2,3)]) * .092
    height = terrain(2.05, warped, 8) + .28 * terrain(8.5, warped, 3)
    ridges = (1 - saturate(abs(terrain(15.0, warped)))) ** 3
    colors = ramp(height + .13*ridges, [-3, -.18, -.04, .01, .11, .4, .8, 1.4, 2.6],
                  [(15,40,54), (29,67,79), (60,106,105), (76,126,117), (135,132,95),
                   (113,107,70), (146,130,89), (166,156,119), (202,203,179)])
    ice = saturate((abs(latitude) - 1.28 + terrain(11, offset=18) * .045) * 9)
    colors = mix(colors, np.array([192,205,204]), ice)
    # Curl the cloud belts into broad storm systems before introducing small filaments.
    curl = terrain(2.5, offset=13)
    curl2 = terrain(4.7, offset=8)
    clouds_pos = sphere + np.array([np.sin(curl * 2), np.cos(curl * 1.3), curl2]) * .18
    clouds = terrain(6.5, clouds_pos, 11)
    cloud_cover = saturate((clouds-.3)*.8)
    colors = mix(colors, np.array([218,225,217]), cloud_cover*.86)
    return colors * (1 + rocky_relief(height, 1.8)[...,None] * (1-cloud_cover[...,None]))

def layers():
    rng, noise, terrain = basis(4030)
    relief = terrain(4,offset=3)*.12 + terrain(13, offset=10)*.04
    deposits = terrain(2.4,offset=11)
    # Geodesic impact basins and broken ejecta rays. Centers are uniform over surface area.
    for i in range(370):
        n = rng.normal(size=3); n /= np.linalg.norm(n)
        radius = rng.uniform(.018,.08) if i>28 else rng.uniform(.075,.24)
        dot = sphere[0]*n[0]+sphere[1]*n[1]+sphere[2]*n[2]
        local = dot>np.cos(radius*1.72)
        d = np.arccos(np.clip(dot[local],-1,1))/radius
        bowl = -0.45*(1-np.minimum(1,d)**1.75)
        rim = .31*np.exp(-((d-.98)/.085)**2) + .11*np.exp(-((d-1.05)/.24)**2)
        relief[local] += (bowl+rim)*np.sqrt(radius)
        deposits[local] += .18*np.exp(-((d-1.1)/.31)**2)
    value = deposits*.59 + relief*1.8 + terrain(74,offset=9)*.10
    colors = ramp(value,[-2.2,-.8,-.2,.2,.7,1.45,2.2],
                  [(48,47,53),(85,74,72),(122,103,93),(151,132,114),(165,153,135),(193,184,169),(209,202,190)])
    return colors*(1+rocky_relief(relief,16)[...,None])

def flight():
    _,noise,terrain = basis(9307)
    # Vortices shear the atmospheric bands in opposite directions at alternating latitudes.
    lon=longitude.copy(); lat=latitude.copy()
    for x,y,rx,ry,twist in [(-.44,-.28,.4,.10,3.0),(.62,.32,.33,.095,-3.4),(.0,.04,.22,.08,2.2),
                                (1.6,-.45,.22,.06,3.4),(-1.4,.42,.35,.10,-2.2),(-2.45,-.08,.31,.13,3.0)]:
        dx=np.arctan2(np.sin(lon-x),np.cos(lon-x))/rx
        dy=(lat-y)/ry
        angle=twist*np.exp(-1.8*(dx*dx+dy*dy))
        lon += ((dx*np.cos(angle)-dy*np.sin(angle))-dx)*rx
        lat += ((dx*np.sin(angle)+dy*np.cos(angle))-dy)*ry
    pos=np.array([np.cos(lat)*np.sin(lon), np.sin(lat)*2.8, np.cos(lat)*np.cos(lon)])
    wave = lat + .022*terrain(4,pos,10) + .009*terrain(11,pos,1)
    storms=terrain(6,pos,15)
    warm = (.56*np.sin(wave*29+.3) + .37*np.sin(wave*58-.7)+.22*np.cos(wave*101)
            + .2*storms + .1*noise(115,pos,4))
    colors=ramp(warm,[-1.55,-.83,-.23,.12,.52,1.02,1.55],
                [(84,64,56),(124,88,71),(175,126,94),(197,161,124),(211,186,151),(226,207,177),(241,223,198)])
    return colors

def signal():
    _,noise,terrain = basis(29144)
    warp=sphere+.085*np.array([terrain(2.8,offset=x) for x in (3,7,12)])
    # Stress fractures cut through striated ice sheets. The same coordinates wrap the poles.
    fractures=np.exp(-(terrain(4.4,warp,3)/.056)**2)
    minor=np.exp(-(terrain(11,warp,7)/.053)**2)
    swath=terrain(3,warp,16)+.42*terrain(12,warp,7)
    grain=np.sin((sphere[1]+.18*terrain(3,warp,2))*118)*.14
    colors=ramp(swath+grain,[-2.1,-1.1,-.48,.10,.63,1.2,2.5],
                [(35,53,64),(57,81,91),(81,107,121),(116,142,154),(156,176,183),(186,199,205),(215,220,218)])
    colors=mix(colors,np.array([64,73,80]),saturate(fractures*.55 + minor*.29))
    return colors * (1+rocky_relief(swath,1.5)[...,None])

# tilt, pitch, membrane colour, atmosphere density and specular weight match planet.ts
MATERIALS = [
    ("routes", routes, -.20,.17,(.42,.65,.75),.52,.050),
    ("layers", layers, .15,-.12,(0,0,0),0,.014),
    ("flight", flight, -.30,.19,(.85,.63,.43),.33,.028),
    ("signal", signal, .35,-.18,(.48,.67,.78),.14,.064)
]

def sprite(texture, tilt, pitch, atmosphere, density, specular, size=672):
    xx, yy=np.meshgrid((np.arange(size)+.5)/size*2-1,1-(np.arange(size)+.5)/size*2)
    x=xx/.865;y=yy/.865
    radius2=x*x+y*y
    z=np.sqrt(np.maximum(0,1-radius2))
    # Rotate view-space normals into local planet coordinates.
    lx=x*np.cos(tilt)+y*np.sin(tilt); ly=-x*np.sin(tilt)+y*np.cos(tilt)
    ly,lz=ly*np.cos(pitch)+z*np.sin(pitch),-ly*np.sin(pitch)+z*np.cos(pitch)
    uu=(np.arctan2(lx,lz)/(2*np.pi)+.5)*WIDTH-.5
    vv=np.arccos(np.clip(ly,-1,1))/np.pi*HEIGHT-.5
    coords=np.array([np.clip(vv,0,HEIGHT-1),uu])
    base=np.stack([map_coordinates(texture[:,:,i],coords,order=1,mode='grid-wrap') for i in range(3)],axis=-1)/255
    light=np.array([-.72,.49,.48]); light/=np.linalg.norm(light)
    half=light+[0,0,1]; half/=np.linalg.norm(half)
    lambert=x*light[0]+y*light[1]+z*light[2]
    highlight=saturate(x*half[0]+y*half[1]+z*half[2])**32
    rise=saturate((lambert+.10)/.68);rise=rise**2*(3-2*rise)
    rim=np.maximum(0,1-z)**3.2*rise*density
    linear=base**2.2*(.010+1.30*np.maximum(0,lambert[...,None])) + highlight[...,None]*specular
    linear+=rim[...,None]*np.array(atmosphere)**2.2
    srgb=(saturate(linear)**(1/2.2)*255).astype('uint8')
    alpha=saturate((1-np.sqrt(radius2))*size*.865/2+.5)*255
    rgba=np.dstack((srgb,alpha.astype('uint8')))
    rgba[rgba[:,:,3]==0,:3]=0
    return Image.fromarray(rgba)

if __name__=='__main__':
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for key, build, tilt, pitch, atmosphere, density, specular in MATERIALS:
        surface=np.clip(build(),0,255).astype('uint8')
        path=OUTPUT/(key+'-surface.webp')
        Image.fromarray(surface).save(path,quality=88,method=6)
        saved=np.asarray(Image.open(path).convert('RGB'))
        globe=sprite(saved,tilt,pitch,atmosphere,density,specular)
        globe.save(OUTPUT/(key+'.webp'),quality=89,method=6)
        Image.open(OUTPUT/(key+'.webp')).resize((160,160), Image.Resampling.LANCZOS).save(OUTPUT/(key+'-distant.webp'),quality=80,method=6)
        globe.resize((256,256), Image.Resampling.LANCZOS).save(OUTPUT/(key+'-small.webp'),quality=87,method=6)
        print(key,flush=True)
