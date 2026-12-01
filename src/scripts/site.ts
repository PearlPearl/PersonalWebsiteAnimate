import {initializeField} from './field';
import {settings} from './galaxy/settings';
import {startUniverse} from './galaxy/engine';
const {state,changes}=settings();
const engine=startUniverse(document.querySelector('#sky')!,state);
const updateFace=initializeField(document.querySelector('.hero')!,document.querySelector('#portrait')!,()=>state.motion!=='static');
changes.addEventListener('change',()=>{updateFace();engine.refresh()});
document.querySelector('#settings-open')!.addEventListener('click',()=>document.querySelector<HTMLDialogElement>('#settings')!.showModal());
document.documentElement.classList.add('js');
