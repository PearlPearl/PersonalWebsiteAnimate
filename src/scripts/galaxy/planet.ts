// Deferred single-pass orthographic renderer. A ray intersects the planet and its moon
// analytically; depth, surface normals, lighting and occlusion use 3D coordinates.
const materials = {
  routes: {
    tilt: -0.2,
    pitch: 0.17,
    air: [0.42, 0.65, 0.75],
    density: 0.52,
    gloss: 0.05,
    period: 102,
  },
  layers: {
    tilt: 0.15,
    pitch: -0.12,
    air: [0, 0, 0],
    density: 0,
    gloss: 0.014,
    period: 115,
  },
  flight: {
    tilt: -0.3,
    pitch: 0.19,
    air: [0.85, 0.63, 0.43],
    density: 0.33,
    gloss: 0.028,
    period: 82,
  },
  signal: {
    tilt: 0.35,
    pitch: -0.18,
    air: [0.48, 0.67, 0.78],
    density: 0.14,
    gloss: 0.064,
    period: 109,
  },
} as const;

export type PlanetId = keyof typeof materials;
export type PlanetQuality = "eco" | "balanced" | "ultra";
type Graphics = NonNullable<ReturnType<typeof resources>>;

const vertexSource = `
attribute vec2 aPosition;
varying vec2 vScreen;
void main() {
  vScreen = aPosition;
  gl_Position = vec4(aPosition, 0., 1.);
}`;

const fragmentSource = `
precision highp float;
varying vec2 vScreen;
uniform vec2 uAspect;
uniform float uPixel;
uniform float uAngle;
uniform vec2 uAttitude;
uniform float uRim;
uniform vec3 uAir;
uniform float uGloss;
uniform bool uRelief;
uniform vec3 uMoon;
uniform float uMoonRadius;
uniform sampler2D uSurface;

const float pi = 3.14159265;
const vec3 light = vec3(-.72,.49,.48);
float impactShadow(vec3 point, vec3 lamp, vec3 body, float radius) {
  vec3 delta = body-point;
  float projection = dot(delta,lamp);
  float clearance = length(delta-lamp*projection);
  return projection>0. ? smoothstep(radius*.92,radius*1.06,clearance) : 1.;
}
void main() {
  vec2 xy = vScreen * uAspect / .865;
  float r = length(xy);
  vec2 moonXY = (xy-uMoon.xy)/max(.001,uMoonRadius);
  float moonR = length(moonXY);
  bool planetHit = r < 1.+uPixel;
  bool moonHit = uMoonRadius > 0. && moonR < 1.+uPixel/uMoonRadius;
  if (!planetHit && !moonHit) { gl_FragColor = vec4(0.); return; }
  vec3 lamp = normalize(light);
  float z = sqrt(max(0.,1.-r*r));
  float moonZ = sqrt(max(0.,1.-moonR*moonR));
  bool moonFirst = moonHit && (!planetHit || uMoon.z+moonZ*uMoonRadius>z);
  vec3 n;
  vec3 albedo;
  float edge;
  float shadow;
  if (moonFirst) {
    n = normalize(vec3(moonXY,moonZ));
    vec2 uv = vec2(atan(n.x,n.z)/(2.*pi)+.5,acos(clamp(n.y,-1.,1.))/pi);
    float maria = dot(texture2D(uSurface, uv*vec2(2.,1.)).rgb,vec3(.21,.72,.07));
    albedo = mix(vec3(.25,.25,.24),vec3(.77,.75,.69),maria);
    edge = 1.-smoothstep(1.-uPixel/uMoonRadius,1.+uPixel/uMoonRadius,moonR);
    shadow = impactShadow(uMoon+n*uMoonRadius,lamp,vec3(0.),1.);
  } else {
    n = normalize(vec3(xy,z));
    float ct=cos(uAttitude.x), st=sin(uAttitude.x);
    vec3 local = vec3(ct*n.x+st*n.y,-st*n.x+ct*n.y,n.z);
    float cp=cos(uAttitude.y),sp=sin(uAttitude.y);
    local.yz=vec2(cp*local.y+sp*local.z,-sp*local.y+cp*local.z);
    vec2 uv=vec2((atan(local.x,local.z)+uAngle)/(2.*pi)+.5,acos(clamp(local.y,-1.,1.))/pi);
    albedo=texture2D(uSurface,uv).rgb;
    if(uRelief) {
      vec3 weights=vec3(.2126,.7152,.0722);
      float h=dot(albedo,weights);
      vec2 grad=vec2(dot(texture2D(uSurface,uv+vec2(.001,0.)).rgb,weights)-h,
                     dot(texture2D(uSurface,uv+vec2(0.,.002)).rgb,weights)-h);
      n=normalize(n+vec3(-grad.x,grad.y,0.)*.28);
    }
    edge=1.-smoothstep(1.-uPixel,1.+uPixel,r);
    shadow=uMoonRadius>0.?impactShadow(n,lamp,uMoon,uMoonRadius):1.;
  }
  float diffuse=dot(n,lamp);
  float highlight=pow(max(0.,dot(n,normalize(lamp+vec3(0.,0.,1.)))),32.);
  vec3 color=pow(albedo,vec3(2.2))*(.010+1.30*max(0.,diffuse)*shadow);
  color+=highlight*(moonFirst?.008:uGloss)*shadow;
  if (!moonFirst) {
    float rim=pow(max(0.,1.-z),3.2)*smoothstep(-.10,.58,diffuse)*uRim;
    color+=pow(uAir,vec3(2.2))*rim;
  }
  gl_FragColor=vec4(pow(clamp(color,0.,1.),vec3(1./2.2)),edge);
}`;

function resources(gl: WebGLRenderingContext) {
  const program = gl.createProgram(),
    buffer = gl.createBuffer();
  if (!program || !buffer) {
    gl.deleteProgram(program);
    gl.deleteBuffer(buffer);
    return null;
  }
  const shaders: WebGLShader[] = [];
  let success = false;
  try {
    for (const [kind, source] of [
      [gl.VERTEX_SHADER, vertexSource],
      [gl.FRAGMENT_SHADER, fragmentSource],
    ] as const) {
      const shader = gl.createShader(kind);
      if (!shader) return null;
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "aPosition");
    if (position < 0) return null;
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    const location = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      aspect: location("uAspect"),
      pixel: location("uPixel"),
      angle: location("uAngle"),
      attitude: location("uAttitude"),
      rim: location("uRim"),
      air: location("uAir"),
      gloss: location("uGloss"),
      relief: location("uRelief"),
      moon: location("uMoon"),
      moonRadius: location("uMoonRadius"),
    };
    gl.uniform1i(location("uSurface"), 0);
    success = true;
    return { program, buffer, uniforms };
  } finally {
    for (const shader of shaders) {
      gl.detachShader(program, shader);
      gl.deleteShader(shader);
    }
    if (!success) {
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    }
  }
}

// Image decoding and loading share a timeout. Aborting on scene departure releases
// listeners and drops any late completion without replacing the current object.
function loadSurface(id: PlanetId, signal: AbortSignal) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    let timer = 0;
    const cleanup = () => {
      image.onload = null;
      image.onerror = null;
      signal.removeEventListener("abort", fail);
      clearTimeout(timer);
    };
    const fail = () => {
      cleanup();
      image.removeAttribute("src");
      reject(new Error("Planet surface unavailable"));
    };
    if (signal.aborted) {
      fail();
      return;
    }
    timer = window.setTimeout(fail, 7000);
    signal.addEventListener("abort", fail, { once: true });
    image.onload = () => {
      cleanup();
      resolve(image);
    };
    image.onerror = fail;
    image.decoding = "async";
    image.src = "/galaxy/planets/" + id + "-surface.webp";
  });
}

/**
 * The owner provides one canvas above a matching 2.5D sprite. Keep the canvas laid
 * out even when transparent. onReady toggles its visibility; no placeholder UI or
 * navigation lives inside WebGL. render receives the bounded shared clock in seconds.
 */
export function createPlanetRenderer(
  canvas: HTMLCanvasElement,
  onReady: (ready: boolean) => void,
) {
  let gl: WebGLRenderingContext | null = null,
    graphics: Graphics | null = null;
  let current: PlanetId | null = null,
    quality: PlanetQuality = "balanced",
    moon: number | null = null;
  let active: WebGLTexture | null = null,
    pending: AbortController | null = null;
  let lost = false,
    unavailable = false,
    disposed = false,
    ready = false,
    restores = 0;
  let seconds = 0,
    cssWidth = canvas.clientWidth,
    cssHeight = canvas.clientHeight;
  let dirtySize = true;
  let resolution = 1, sampleStart = 0, sampleDraws = 0;
  function sampleCadence(now: number) {
    if (!sampleStart) sampleStart = now;
    sampleDraws++;
    const duration = now - sampleStart;
    if (duration < 2000) return;
    const fps = sampleDraws * 1000 / duration;
    const next = fps < 19 ? Math.max(0.60, resolution - 0.15)
      : fps > 28 ? Math.min(1, resolution + 0.08) : resolution;
    dirtySize ||= next !== resolution;
    resolution = next;
    sampleStart = now;
    sampleDraws = 0;
  }
  const cache = new Map<PlanetId, WebGLTexture>();
  const failed = new Set<PlanetId>();
  function report(value: boolean) {
    if (ready !== value) {
      ready = value;
      onReady(value);
    }
  }

  function prepare() {
    if (unavailable || lost || disposed) return false;
    if (!gl) {
      try {
        gl = canvas.getContext("webgl", {
          alpha: true,
          premultipliedAlpha: false,
          depth: false,
          stencil: false,
          antialias: false,
          preserveDrawingBuffer: false,
          powerPreference: "low-power",
        });
      } catch {
        gl = null;
      }
    }
    if (!gl) {
      unavailable = true;
      return false;
    }
    if (!graphics) {
      graphics = resources(gl);
      if (!graphics) {
        unavailable = true;
        return false;
      }
    }
    return true;
  }
  function draw() {
    if (
      !current ||
      !active ||
      !gl ||
      !graphics ||
      lost ||
      disposed ||
      document.hidden
    )
      return;
    if (dirtySize) {
      const dpr = Math.min(
        devicePixelRatio || 1,
        quality === "ultra" ? 2 : 1.5,
      );
      // Limit fill rate on large monitors even when the user unlocks Ultra.
      const scale = Math.min(
        dpr,
        (quality === "ultra" ? 1080 : 720) / Math.max(1, cssWidth, cssHeight),
      );
      canvas.width = Math.max(1, Math.round(cssWidth * scale * resolution));
      canvas.height = Math.max(1, Math.round(cssHeight * scale * resolution));
      dirtySize = false;
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    const m = materials[current],
      u = graphics.uniforms;
    const short = Math.min(canvas.width, canvas.height);
    gl.uniform2f(u.aspect, canvas.width / short, canvas.height / short);
    gl.uniform1f(u.pixel, 1 / (short * 0.865));
    gl.uniform1f(u.angle, ((seconds / m.period) % 1) * Math.PI * 2);
    gl.uniform2f(u.attitude, m.tilt, m.pitch);
    gl.uniform3f(u.air, m.air[0], m.air[1], m.air[2]);
    gl.uniform1f(u.rim, m.density);
    gl.uniform1f(u.gloss, m.gloss);
    gl.uniform1i(u.relief, quality === "ultra" ? 1 : 0);
    if (moon !== null) {
      const angle =
        0.65 +
        moon * 2.12 +
        (seconds * (moon % 2 === 0 ? 1 : -1) * Math.PI * 2) / (52 + moon * 6);
      const distance = 1.1,
        inclination = 0.35;
      gl.uniform3f(
        u.moon,
        Math.cos(angle) * distance,
        Math.sin(angle) * distance * Math.sin(inclination),
        Math.sin(angle) * distance * Math.cos(inclination),
      );
    }
    gl.uniform1f(u.moonRadius, moon === null ? 0 : 0.068);
    gl.bindTexture(gl.TEXTURE_2D, active);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (canvas.width > 1 && canvas.height > 1) report(true);
  }
  const observer = new ResizeObserver(([entry]) => {
    cssWidth = entry.contentRect.width;
    cssHeight = entry.contentRect.height;
    dirtySize = true;
    draw();
  });
  observer.observe(canvas);
  async function select(id: PlanetId, nextQuality: PlanetQuality = "balanced") {
    pending?.abort();
    pending = null;
    const previous = current;
    current = id;
    quality = nextQuality;
    dirtySize = true;
    if (previous !== id) moon = null;
    if (
      nextQuality === "eco" ||
      !Object.hasOwn(materials, id) ||
      !prepare() ||
      failed.has(id)
    ) {
      active = null;
      report(false);
      return;
    }
    const cached = cache.get(id);
    if (cached) {
      cache.delete(id);
      cache.set(id, cached);
      active = cached;
      draw();
      return;
    }
    active = null;
    report(false);
    const request = new AbortController();
    pending = request;
    let texture: WebGLTexture | null = null;
    try {
      const image = await loadSurface(id, request.signal);
      if (request.signal.aborted || lost || disposed || !gl) return;
      texture = gl.createTexture();
      if (!texture) throw Error("texture");
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR,
      );
      gl.generateMipmap(gl.TEXTURE_2D);
      if (gl.getError() !== gl.NO_ERROR) throw Error("upload");
      active = texture;
      cache.set(id, texture);
      texture = null;
      if (cache.size > 2) {
        const oldest = cache.keys().next().value!;
        gl.deleteTexture(cache.get(oldest)!);
        cache.delete(oldest);
      }
      draw();
    } catch {
      gl?.deleteTexture(texture);
      if (!request.signal.aborted && !lost && !disposed) {
        failed.add(id);
        report(false);
      }
    } finally {
      if (pending === request) pending = null;
    }
  }
  function suspend() {
    sampleStart = sampleDraws = 0;
    pending?.abort();
    pending = null;
    current = null;
    moon = null;
    active = null;
    report(false);
  }
  function contextLost(event: Event) {
    event.preventDefault();
    lost = true;
    pending?.abort();
    active = null;
    graphics = null;
    cache.clear();
    report(false);
  }
  function contextRestored() {
    lost = false;
    if (++restores > 1) {
      unavailable = true;
      return;
    }
    unavailable = false;
    if (current) void select(current, quality);
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    suspend();
    observer.disconnect();
    canvas.removeEventListener("webglcontextlost", contextLost);
    canvas.removeEventListener("webglcontextrestored", contextRestored);
    if (gl && !lost) {
      for (const texture of cache.values()) gl.deleteTexture(texture);
      if (graphics) {
        gl.deleteProgram(graphics.program);
        gl.deleteBuffer(graphics.buffer);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
    cache.clear();
    graphics = null;
    gl = null;
  }
  canvas.addEventListener("webglcontextlost", contextLost);
  canvas.addEventListener("webglcontextrestored", contextRestored);
  return {
    select,
    suspend,
    dispose,
    setMoon(index: number | null) {
      moon = index;
      draw();
    },
    render(timeSeconds: number) {
      if (ready && active && !lost) sampleCadence(performance.now());
      if (Number.isFinite(timeSeconds)) seconds = timeSeconds;
      draw();
    },
  };
}
