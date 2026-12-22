import{C as $e,V as v,M as ct,T as rt,Q as he,S as ue,a as B,R as Qe,P as Je,b as kt,c as _e,d as Me,L as ta,e as ea,f as de,g as me,B as yt,h as L,i as aa,j as oa,F as St,W as ia,A as sa,k as na,l as ra,m as la,G as Pe,n as bt,N as Ut,D as Wt,o as st,p as ca,q as ha,E as Te,r as Se,s as Ae,t as ua,I as da,u as Yt,v as oe,w as Ee,x as De,y as ma}from"./three-B58Zx74t.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function a(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(i){if(i.ep)return;i.ep=!0;const n=a(i);fetch(i.href,n)}})();const pe={type:"change"},ie={type:"start"},Ce={type:"end"},At=new Qe,fe=new Je,pa=Math.cos(70*kt.DEG2RAD),k=new v,N=2*Math.PI,b={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},te=1e-6;class fa extends $e{constructor(t,a=null){super(t,a),this.state=b.NONE,this.enabled=!0,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ct.ROTATE,MIDDLE:ct.DOLLY,RIGHT:ct.PAN},this.touches={ONE:rt.ROTATE,TWO:rt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new he,this._lastTargetPosition=new v,this._quat=new he().setFromUnitVectors(t.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ue,this._sphericalDelta=new ue,this._scale=1,this._panOffset=new v,this._rotateStart=new B,this._rotateEnd=new B,this._rotateDelta=new B,this._panStart=new B,this._panEnd=new B,this._panDelta=new B,this._dollyStart=new B,this._dollyEnd=new B,this._dollyDelta=new B,this._dollyDirection=new v,this._mouse=new B,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=va.bind(this),this._onPointerDown=ga.bind(this),this._onPointerUp=xa.bind(this),this._onContextMenu=Ta.bind(this),this._onMouseWheel=ba.bind(this),this._onKeyDown=_a.bind(this),this._onTouchStart=Ma.bind(this),this._onTouchMove=Pa.bind(this),this._onMouseDown=wa.bind(this),this._onMouseMove=ya.bind(this),this._interceptControlDown=Sa.bind(this),this._interceptControlUp=Aa.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pe),this.update(),this.state=b.NONE}update(t=null){const a=this.object.position;k.copy(a).sub(this.target),k.applyQuaternion(this._quat),this._spherical.setFromVector3(k),this.autoRotate&&this.state===b.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let o=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(o)&&isFinite(i)&&(o<-Math.PI?o+=N:o>Math.PI&&(o-=N),i<-Math.PI?i+=N:i>Math.PI&&(i-=N),o<=i?this._spherical.theta=Math.max(o,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(o+i)/2?Math.max(o,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let n=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),n=s!=this._spherical.radius}if(k.setFromSpherical(this._spherical),k.applyQuaternion(this._quatInverse),a.copy(this.target).add(k),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){const r=k.length();s=this._clampDistance(r*this._scale);const h=r-s;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),n=!!h}else if(this.object.isOrthographicCamera){const r=new v(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),n=h!==this.object.zoom;const c=new v(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),s=k.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(At.origin.copy(this.object.position),At.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(At.direction))<pa?this.object.lookAt(this.target):(fe.setFromNormalAndCoplanarPoint(this.object.up,this.target),At.intersectPlane(fe,this.target))))}else if(this.object.isOrthographicCamera){const s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),n=!0)}return this._scale=1,this._performCursorZoom=!1,n||this._lastPosition.distanceToSquared(this.object.position)>te||8*(1-this._lastQuaternion.dot(this.object.quaternion))>te||this._lastTargetPosition.distanceToSquared(this.target)>te?(this.dispatchEvent(pe),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?N/60*this.autoRotateSpeed*t:N/60/60*this.autoRotateSpeed}_getZoomScale(t){const a=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*a)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,a){k.setFromMatrixColumn(a,0),k.multiplyScalar(-t),this._panOffset.add(k)}_panUp(t,a){this.screenSpacePanning===!0?k.setFromMatrixColumn(a,1):(k.setFromMatrixColumn(a,0),k.crossVectors(this.object.up,k)),k.multiplyScalar(t),this._panOffset.add(k)}_pan(t,a){const o=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;k.copy(i).sub(this.target);let n=k.length();n*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*n/o.clientHeight,this.object.matrix),this._panUp(2*a*n/o.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/o.clientWidth,this.object.matrix),this._panUp(a*(this.object.top-this.object.bottom)/this.object.zoom/o.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,a){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const o=this.domElement.getBoundingClientRect(),i=t-o.left,n=a-o.top,s=o.width,r=o.height;this._mouse.x=i/s*2-1,this._mouse.y=-(n/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const a=this.domElement;this._rotateLeft(N*this._rotateDelta.x/a.clientHeight),this._rotateUp(N*this._rotateDelta.y/a.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let a=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(N*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),a=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-N*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),a=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(N*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),a=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-N*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),a=!0;break}a&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const a=this._getSecondPointerPosition(t),o=.5*(t.pageX+a.x),i=.5*(t.pageY+a.y);this._rotateStart.set(o,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const a=this._getSecondPointerPosition(t),o=.5*(t.pageX+a.x),i=.5*(t.pageY+a.y);this._panStart.set(o,i)}}_handleTouchStartDolly(t){const a=this._getSecondPointerPosition(t),o=t.pageX-a.x,i=t.pageY-a.y,n=Math.sqrt(o*o+i*i);this._dollyStart.set(0,n)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const o=this._getSecondPointerPosition(t),i=.5*(t.pageX+o.x),n=.5*(t.pageY+o.y);this._rotateEnd.set(i,n)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const a=this.domElement;this._rotateLeft(N*this._rotateDelta.x/a.clientHeight),this._rotateUp(N*this._rotateDelta.y/a.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const a=this._getSecondPointerPosition(t),o=.5*(t.pageX+a.x),i=.5*(t.pageY+a.y);this._panEnd.set(o,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const a=this._getSecondPointerPosition(t),o=t.pageX-a.x,i=t.pageY-a.y,n=Math.sqrt(o*o+i*i);this._dollyEnd.set(0,n),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const s=(t.pageX+a.x)*.5,r=(t.pageY+a.y)*.5;this._updateZoomParameters(s,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let a=0;a<this._pointers.length;a++)if(this._pointers[a]==t.pointerId){this._pointers.splice(a,1);return}}_isTrackingPointer(t){for(let a=0;a<this._pointers.length;a++)if(this._pointers[a]==t.pointerId)return!0;return!1}_trackPointer(t){let a=this._pointerPositions[t.pointerId];a===void 0&&(a=new B,this._pointerPositions[t.pointerId]=a),a.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const a=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[a]}_customWheelEvent(t){const a=t.deltaMode,o={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(a){case 1:o.deltaY*=16;break;case 2:o.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(o.deltaY*=10),o}}function ga(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function va(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function xa(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ce),this.state=b.NONE;break;case 1:const t=this._pointers[0],a=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:a.x,pageY:a.y});break}}function wa(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=b.DOLLY;break;case ct.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=b.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=b.ROTATE}break;case ct.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=b.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=b.PAN}break;default:this.state=b.NONE}this.state!==b.NONE&&this.dispatchEvent(ie)}function ya(e){switch(this.state){case b.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case b.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case b.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function ba(e){this.enabled===!1||this.enableZoom===!1||this.state!==b.NONE||(e.preventDefault(),this.dispatchEvent(ie),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ce))}function _a(e){this.enabled!==!1&&this._handleKeyDown(e)}function Ma(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=b.TOUCH_ROTATE;break;case rt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=b.TOUCH_PAN;break;default:this.state=b.NONE}break;case 2:switch(this.touches.TWO){case rt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=b.TOUCH_DOLLY_PAN;break;case rt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=b.TOUCH_DOLLY_ROTATE;break;default:this.state=b.NONE}break;default:this.state=b.NONE}this.state!==b.NONE&&this.dispatchEvent(ie)}function Pa(e){switch(this._trackPointer(e),this.state){case b.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case b.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case b.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case b.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=b.NONE}}function Ta(e){this.enabled!==!1&&e.preventDefault()}function Sa(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Aa(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ot=[{lang:"Arabic",text:"بحبك",rtl:!0},{lang:"Arabic (Classical)",text:"أحبك",rtl:!0},{lang:"English",text:"I love you"},{lang:"French",text:"Je t'aime"},{lang:"Spanish",text:"Te amo"},{lang:"Italian",text:"Ti amo"},{lang:"German",text:"Ich liebe dich"},{lang:"Portuguese",text:"Eu te amo"},{lang:"Russian",text:"Я тебя люблю"},{lang:"Japanese",text:"愛してる"},{lang:"Korean",text:"사랑합니다"},{lang:"Chinese (Simplified)",text:"我爱你"},{lang:"Chinese (Traditional)",text:"我愛你"},{lang:"Hindi",text:"मैं तुमसे प्यार करता हूँ"},{lang:"Urdu",text:"مجھے تم سے محبت ہے",rtl:!0},{lang:"Persian",text:"دوستت دارم",rtl:!0},{lang:"Turkish",text:"Seni seviyorum"},{lang:"Greek",text:"Σ' αγαπώ"},{lang:"Dutch",text:"Ik hou van jou"},{lang:"Swedish",text:"Jag älskar dig"},{lang:"Norwegian",text:"Jeg elsker deg"},{lang:"Danish",text:"Jeg elsker dig"},{lang:"Finnish",text:"Minä rakastan sinua"},{lang:"Icelandic",text:"Ég elska þig"},{lang:"Polish",text:"Kocham cię"},{lang:"Czech",text:"Miluji tě"},{lang:"Slovak",text:"Ľúbim ťa"},{lang:"Hungarian",text:"Szeretlek"},{lang:"Romanian",text:"Te iubesc"},{lang:"Bulgarian",text:"Обичам те"},{lang:"Ukrainian",text:"Я тебе кохаю"},{lang:"Belarusian",text:"Я цябе кахаю"},{lang:"Serbian",text:"Волим те"},{lang:"Croatian",text:"Volim te"},{lang:"Bosnian",text:"Volim te"},{lang:"Slovenian",text:"Ljubim te"},{lang:"Macedonian",text:"Те сакам"},{lang:"Albanian",text:"Të dua"},{lang:"Lithuanian",text:"Aš tave myliu"},{lang:"Latvian",text:"Es tevi mīlu"},{lang:"Estonian",text:"Ma armastan sind"},{lang:"Irish",text:"Tá grá agam duit"},{lang:"Scottish Gaelic",text:"Tha gaol agam ort"},{lang:"Welsh",text:"Rwy'n dy garu di"},{lang:"Breton",text:"Da garout a ran"},{lang:"Basque",text:"Maite zaitut"},{lang:"Catalan",text:"T'estimo"},{lang:"Galician",text:"Quérote"},{lang:"Occitan",text:"T'aimi"},{lang:"Corsican",text:"Ti tengu caru"},{lang:"Faroese",text:"Eg elski teg"},{lang:"West Frisian",text:"Ik hâld fan dy"},{lang:"Luxembourgish",text:"Ech hunn dech gär"},{lang:"Maltese",text:"Inħobbok"},{lang:"Esperanto",text:"Mi amas vin"},{lang:"Latin",text:"Te amo"},{lang:"Hebrew",text:"אני אוהב אותך",rtl:!0},{lang:"Yiddish",text:"איך האָב דיך ליב",rtl:!0},{lang:"Kurdish (Kurmanji)",text:"Ez ji te hez dikim"},{lang:"Pashto",text:"زه تا سره مینه لرم",rtl:!0},{lang:"Armenian",text:"Ես քեզ սիրում եմ"},{lang:"Georgian",text:"მიყვარხარ"},{lang:"Azerbaijani",text:"Səni sevirəm"},{lang:"Kazakh",text:"Мен сені жақсы көремін"},{lang:"Uzbek",text:"Men seni sevaman"},{lang:"Turkmen",text:"Men seni söýýärin"},{lang:"Kyrgyz",text:"Мен сени сүйөм"},{lang:"Tajik",text:"Ман туро дӯст медорам"},{lang:"Tatar",text:"Мин сине яратам"},{lang:"Mongolian",text:"Би чамд хайртай"},{lang:"Thai",text:"ฉันรักคุณ"},{lang:"Lao",text:"ຂ້ອຍຮັກເຈົ້າ"},{lang:"Burmese",text:"ချစ်တယ်"},{lang:"Khmer",text:"ខ្ញុំស្រលាញ់អ្នក"},{lang:"Vietnamese",text:"Anh yêu em"},{lang:"Indonesian",text:"Aku cinta kamu"},{lang:"Malay",text:"Saya cintakan awak"},{lang:"Javanese",text:"Aku tresna marang kowe"},{lang:"Sundanese",text:"Abdi bogoh ka anjeun"},{lang:"Filipino",text:"Mahal kita"},{lang:"Cebuano",text:"Gihigugma tika"},{lang:"Bengali",text:"আমি তোমাকে ভালোবাসি"},{lang:"Assamese",text:"মই তোমাক ভাল পাওঁ"},{lang:"Marathi",text:"मी तुझ्यावर प्रेम करतो"},{lang:"Nepali",text:"म तिमीलाई माया गर्छु"},{lang:"Punjabi",text:"ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"},{lang:"Gujarati",text:"હું તને પ્રેમ કરું છું"},{lang:"Odia",text:"ମୁଁ ତୁମକୁ ଭଲପାଏ"},{lang:"Tamil",text:"நான் உன்னை காதலிக்கிறேன்"},{lang:"Telugu",text:"నేను నిన్ను ప్రేమిస్తున్నాను"},{lang:"Kannada",text:"ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"},{lang:"Malayalam",text:"ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"},{lang:"Sinhala",text:"මම ඔයාට ආදරෙයි"},{lang:"Swahili",text:"Nakupenda"},{lang:"Zulu",text:"Ngiyakuthanda"},{lang:"Xhosa",text:"Ndiyakuthanda"},{lang:"Afrikaans",text:"Ek het jou lief"},{lang:"Amharic",text:"አፈቅርሃለሁ"},{lang:"Somali",text:"Waan ku jeclahay"},{lang:"Yoruba",text:"Mo nífẹ̀ rẹ"},{lang:"Igbo",text:"A hụrụ m gị n'anya"},{lang:"Hausa",text:"Ina son ka"},{lang:"Shona",text:"Ndinokuda"},{lang:"Lingala",text:"Nalingi yo"},{lang:"Malagasy",text:"Tiako ianao"},{lang:"Wolof",text:"Dama la nob"},{lang:"Kinyarwanda",text:"Ndagukunda"},{lang:"Hawaiian",text:"Aloha au iā 'oe"},{lang:"Maori",text:"Kei te aroha au ki a koe"},{lang:"Samoan",text:"Ou te alofa ia te oe"},{lang:"Tongan",text:"'Oku ou 'ofa atu"},{lang:"Fijian",text:"Au domoni iko"},{lang:"Haitian Creole",text:"Mwen renmen ou"},{lang:"Quechua",text:"Munakuyki"},{lang:"Guarani",text:"Rohayhu"},{lang:"Nahuatl",text:"Nimitztlazohtla"},{lang:"Greenlandic",text:"Asavakkit"}],Zt="'Cormorant Garamond', 'Amiri', 'Iowan Old Style', 'Geeza Pro', 'Times New Roman', 'Noto Sans', serif",Ht="'Amiri', 'Geeza Pro', 'Arabic Typesetting', 'Traditional Arabic', 'Segoe UI', serif";function ke(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Vt(e,{repeat:t=!1,maxAnisotropy:a=4}={}){const o=new _e(e);return o.colorSpace=Me,o.generateMipmaps=!0,o.minFilter=ta,o.magFilter=ea,o.anisotropy=a,o.wrapS=t?de:me,o.wrapT=t?de:me,o.needsUpdate=!0,o}function Re(e=4){const a=document.createElement("canvas");a.width=2048,a.height=2048;const o=a.getContext("2d");o.clearRect(0,0,2048,2048),o.textBaseline="middle";const i=ke(4217),n=42,s=2048/n;for(let r=0;r<n;r++){const h=r/(n-1),c=(r+.5)*s,l=26+(i()-.5)*8+h*3;let u=-i()*140,d=0;for(;u<2128&&d<80;){d++;const g=ot[Math.floor(i()*ot.length)],m=.48+i()*.52,w=/[\u0600-\u06FF]/.test(g.text),E=i()>.72?500:400,T=w?l*1.15:l;o.direction=g.rtl?"rtl":"ltr",o.font=`${E} ${T.toFixed(1)}px ${w?Ht:Zt}`,o.textAlign="left";const _=o.measureText(g.text),y=Math.max(_.width,T*1.5);o.shadowColor=`rgba(255, 255, 255, ${(m*.35).toFixed(2)})`,o.shadowBlur=4,o.fillStyle=`rgba(255, 255, 255, ${m.toFixed(2)})`,o.fillText(g.text,u,c+(i()-.5)*4),u+=y+14+i()*24}}return o.shadowBlur=0,Vt(a,{repeat:!0,maxAnisotropy:e})}function Oe(e=4){const a=document.createElement("canvas");a.width=1024,a.height=1024;const o=a.getContext("2d");o.clearRect(0,0,1024,1024),o.textBaseline="middle";const i=ke(8913),n=34,s=1024/n;for(let r=0;r<n;r++){const h=(r+.5)*s;let c=-i()*80,l=0;for(;c<1084&&l<60;){l++;const u=ot[Math.floor(i()*ot.length)],d=/[\u0600-\u06FF]/.test(u.text),g=d?21:18+(i()-.5)*4,m=.52+i()*.48;o.direction=u.rtl?"rtl":"ltr",o.font=`400 ${g.toFixed(1)}px ${d?Ht:Zt}`,o.textAlign="left";const w=Math.max(o.measureText(u.text).width,28);o.shadowColor=`rgba(255, 255, 255, ${(m*.45).toFixed(2)})`,o.shadowBlur=3,o.fillStyle=`rgba(255, 255, 255, ${m.toFixed(2)})`,o.fillText(u.text,c,h),c+=w+10+i()*14}}return Vt(a,{repeat:!0,maxAnisotropy:e})}function Le(e=4){const n=document.createElement("canvas");n.width=4*256,n.height=1536;const s=n.getContext("2d");s.clearRect(0,0,n.width,n.height),s.textBaseline="middle",s.textAlign="center";const r=128;for(let c=0;c<r;c++){const l=ot[c%ot.length],u=c%4,d=Math.floor(c/4),g=u*256+256*.5,m=d*48+48*.5,w=/[\u0600-\u06FF]/.test(l.text),E=w?Ht:Zt;let T=w?30:25;s.direction=l.rtl?"rtl":"ltr",s.font=`500 ${T}px ${E}`;const _=s.measureText(l.text).width;_>234&&(T*=234/_,s.font=`500 ${T.toFixed(1)}px ${E}`),s.shadowColor="rgba(255, 255, 255, 0.72)",s.shadowBlur=7,s.fillStyle="rgba(255, 255, 255, 0.98)",s.fillText(l.text,g,m)}return s.shadowBlur=0,{texture:Vt(n,{repeat:!1,maxAnisotropy:e}),cols:4,rows:32,count:ot.length}}function zt(e,t=!1,a=4){const n=document.createElement("canvas");n.width=512,n.height=256;const s=n.getContext("2d");s.clearRect(0,0,512,256);const r=s.createRadialGradient(512*.5,256*.5,8,512*.5,256*.5,195);return r.addColorStop(0,"rgba(255, 238, 196, 0.24)"),r.addColorStop(.5,"rgba(238, 196, 130, 0.09)"),r.addColorStop(1,"rgba(238, 196, 130, 0)"),s.fillStyle=r,s.fillRect(0,0,512,256),s.fillStyle="rgba(255, 240, 200, 0.72)",s.beginPath(),s.arc(512*.16,256*.51,3.2,0,Math.PI*2),s.arc(512*.84,256*.51,3.2,0,Math.PI*2),s.fill(),s.textAlign="center",s.textBaseline="middle",s.direction=t?"rtl":"ltr",t?s.font=`700 122px ${Ht}`:s.font=`italic 500 108px ${Zt}`,s.shadowColor="rgba(255, 214, 138, 0.92)",s.shadowBlur=24,s.fillStyle="rgba(255, 246, 224, 0.96)",s.fillText(e,512*.5,256*.52),s.shadowColor="rgba(255, 248, 230, 0.85)",s.shadowBlur=6,s.fillStyle="rgba(255, 252, 242, 1.0)",s.fillText(e,512*.5,256*.52),s.shadowBlur=0,Vt(n,{repeat:!1,maxAnisotropy:a})}function Ea(){const t=document.createElement("canvas");t.width=128,t.height=128;const a=t.getContext("2d"),o=a.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);o.addColorStop(0,"rgba(255, 255, 255, 1.0)"),o.addColorStop(.22,"rgba(242, 226, 255, 0.82)"),o.addColorStop(.55,"rgba(182, 128, 236, 0.22)"),o.addColorStop(1,"rgba(130, 62, 196, 0.0)"),a.fillStyle=o,a.fillRect(0,0,128,128);const i=new _e(t);return i.colorSpace=Me,i.needsUpdate=!0,i}const Da=2.399963229728653;function Ca(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ka(e,t,a){const o=Math.max(0,Math.min(1,(a-e)/(t-e)));return o*o*(3-2*o)}function Ra(e=44){const t=Ca(202612),a=[];for(let o=0;o<e;o++){const i=o/(e-1),n=o*Da+(t()-.5)*.11,s=Math.pow(i,.9),r=.92+Math.pow(s,.72)*2.38+(t()-.5)*.1,h=1.62+Math.pow(s,.56)*1.12+(t()-.5)*.1,c=.06+Math.pow(s,1.32)*.64,l=.68-Math.pow(s,.85)*.82,u=-.07+Math.pow(s,1.15)*.28+(t()-.5)*.02,d=.09+Math.pow(s,.9)*.76+(t()-.5)*.045,g=.76+(1-s)*.28,m=.58+(1-s)*.28,w=.05+s*.06,E=.28+Math.pow(s,.82)*.54+t()*.05,T=.026+Math.pow(s,.85)*.042+t()*.012,_=1.15+t()*.85,y=t()*Math.PI*2,C=(1-s)*.34+t()*.04,S=(t()-.5)*.16,R=.86+s*.18+(t()-.5)*.07,f=new B(t(),t()),P=new B(.55+r*.16,.48+h*.18);a.push({index:o,t:s,angle:n,width:r,height:h,baseRadius:c,baseY:l,tiltBud:u,tiltOpen:d,cupBud:g,cupOpen:m,curlBud:w,curlOpen:E,ruffleAmp:T,ruffleFreq:_,rufflePhase:y,openDelay:C,hueShift:S,brightness:R,uvOffset:f,uvScale:P})}return a}function D(e,t,a,o){const i=Math.abs(t),n=Math.sin(Math.pow(a,.5)*Math.PI*.96),s=Math.pow(Math.sin(a*Math.PI*.72),.7)*.22,r=Math.max(.14,n*.92+s),h=-.055*(t*t)*Math.pow(a,2.2),c=e.ruffleAmp*.35*Math.pow(a,2.2)*Math.sin(t*Math.PI*e.ruffleFreq+e.rufflePhase),l=e.width*.5*r,u=t*l,d=(a+h+c*.4)*e.height,g=kt.lerp(e.cupBud,e.cupOpen,o),m=kt.lerp(e.curlBud,e.curlOpen,o),w=e.ruffleAmp*(.4+.6*o),E=-g*(t*t)*(.24+.76*Math.sin(a*Math.PI*.88))*(e.width*.44),T=Math.max(0,(a-.66)/.34),_=m*Math.pow(T,2)*(.72+.28*(1-i*.5))*.92,y=w*Math.pow(a,2)*Math.sin(t*Math.PI*e.ruffleFreq+e.rufflePhase),C=-.22*Math.sin(a*Math.PI*.95)*(1-.35*t*t),S=E+_+y+C,R=kt.lerp(e.tiltBud,e.tiltOpen,o),f=Math.cos(R),P=Math.sin(R),G=d*f-S*P,U=d*P+S*f,I=e.baseRadius+Math.pow(a,1.5)*o*.14,p=U+I,O=G+e.baseY,A=Math.cos(e.angle),x=Math.sin(e.angle);return new v(u*A+p*x,O,-u*x+p*A)}function Oa(e,t=34,a=22){const o=(t+1)*(a+1),i=t*a*2,n=e.length*o,s=e.length*i*3,r=new Float32Array(n*3),h=new Float32Array(n*3),c=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n*2),d=new Float32Array(n*2),g=new Float32Array(n*4),m=new Uint32Array(s),w=new v,E=new v,T=new v,_=new v,y=new v;let C=0,S=0;const R=.015;for(const P of e){const G=C;for(let I=0;I<=a;I++){const p=I/a;for(let O=0;O<=t;O++){const A=O/t*2-1;w.copy(D(P,A,p,1)),E.copy(D(P,A,p,0)),T.copy(D(P,Math.min(1,A+R),p,1)).sub(D(P,Math.max(-1,A-R),p,1)),_.copy(D(P,A,Math.min(1,p+R),1)).sub(D(P,A,Math.max(0,p-R),1)),y.crossVectors(T,_).normalize(),Number.isNaN(y.x)&&y.set(0,1,0);const x=C*3,W=C*2,K=C*4;r[x]=w.x,r[x+1]=w.y,r[x+2]=w.z,h[x]=E.x,h[x+1]=E.y,h[x+2]=E.z,c[x]=y.x,c[x+1]=y.y,c[x+2]=y.z,T.copy(D(P,Math.min(1,A+R),p,0)).sub(D(P,Math.max(-1,A-R),p,0)),_.copy(D(P,A,Math.min(1,p+R),0)).sub(D(P,A,Math.max(0,p-R),0)),y.crossVectors(T,_).normalize(),Number.isNaN(y.x)&&y.set(0,1,0),l[x]=y.x,l[x+1]=y.y,l[x+2]=y.z,u[W]=P.uvOffset.x+O/t*P.uvScale.x,u[W+1]=P.uvOffset.y+p*P.uvScale.y,d[W]=O/t,d[W+1]=p,g[K]=P.t,g[K+1]=P.openDelay,g[K+2]=P.hueShift,g[K+3]=P.brightness,C++}}const U=t+1;for(let I=0;I<a;I++)for(let p=0;p<t;p++){const O=G+I*U+p,A=O+1,x=O+U,W=x+1;m[S++]=O,m[S++]=A,m[S++]=W,m[S++]=O,m[S++]=W,m[S++]=x}}const f=new yt;return f.setAttribute("position",new L(r,3)),f.setAttribute("aBudPos",new L(h,3)),f.setAttribute("normal",new L(c,3)),f.setAttribute("aBudNormal",new L(l,3)),f.setAttribute("uv",new L(u,2)),f.setAttribute("aPetalUv",new L(d,2)),f.setAttribute("aMeta",new L(g,4)),f.setIndex(new L(m,1)),f.computeBoundingSphere(),f}function La(e,t=0,a=.72,o=.62,i=.24,n=.055,s=!1,r=10,h=6){const c=(r+1)*(h+1),l=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*3),g=new Float32Array(c*3),m=new Float32Array(c*2),w=new Float32Array(c*4),E=[],T=new v,_=new v,y=new v,C=new v,S=.015,R=s?-1:1;let f=0;for(let U=0;U<=h;U++){const I=U/h,p=Math.max(.08,Math.min(.95,a+(I-.5)*i));for(let O=0;O<=r;O++){const A=O/r,x=Math.max(-.9,Math.min(.9,t+(A-.5)*o)),W=D(e,x,p,1);T.copy(D(e,Math.min(1,x+S),p,1)).sub(D(e,Math.max(-1,x-S),p,1)),_.copy(D(e,x,Math.min(1,p+S),1)).sub(D(e,x,Math.max(0,p-S),1)),y.crossVectors(T,_).normalize(),Number.isNaN(y.x)&&y.set(0,1,0),W.addScaledVector(y,n*R);const K=D(e,x,p,0);T.copy(D(e,Math.min(1,x+S),p,0)).sub(D(e,Math.max(-1,x-S),p,0)),_.copy(D(e,x,Math.min(1,p+S),0)).sub(D(e,x,Math.max(0,p-S),0)),C.crossVectors(T,_).normalize(),Number.isNaN(C.x)&&C.set(0,1,0),K.addScaledVector(C,n*R),l[f*3]=W.x,l[f*3+1]=W.y,l[f*3+2]=W.z,u[f*3]=K.x,u[f*3+1]=K.y,u[f*3+2]=K.z,d[f*3]=y.x,d[f*3+1]=y.y,d[f*3+2]=y.z,g[f*3]=C.x,g[f*3+1]=C.y,g[f*3+2]=C.z,m[f*2]=s?1-A:A,m[f*2+1]=I,w[f*4]=e.t,w[f*4+1]=e.openDelay,w[f*4+2]=e.hueShift,w[f*4+3]=p,f++}}const P=r+1;for(let U=0;U<h;U++)for(let I=0;I<r;I++){const p=U*P+I,O=p+1,A=p+P,x=A+1;E.push(p,O,x,p,x,A)}const G=new yt;return G.setAttribute("position",new L(l,3)),G.setAttribute("aBudPos",new L(u,3)),G.setAttribute("normal",new L(d,3)),G.setAttribute("aBudNormal",new L(g,3)),G.setAttribute("uv",new L(m,2)),G.setAttribute("aMeta",new L(w,4)),G.setIndex(E),G.computeBoundingSphere(),{geometry:G,openCenter:D(e,t,a,1)}}function za(){return new aa([new v(0,-.18,0),new v(-.08,-1.35,.05),new v(.1,-2.75,-.04),new v(-.05,-4.15,.06),new v(.03,-5.55,0)])}function Ia(e,t=64,a=14){const o=new oa(e,t,1,a,!1),i=o.attributes.position,n=o.attributes.uv,s=new Float32Array(i.count),r=new v,h=new v;for(let c=0;c<i.count;c++){const l=n.getX(c);e.getPointAt(Math.min(1,Math.max(0,l)),r);const d=.135+Math.exp(-Math.pow(l/.085,2))*.28+(1-l)*.02;h.set(i.getX(c),i.getY(c),i.getZ(c)).sub(r).multiplyScalar(d),i.setXYZ(c,r.x+h.x,r.y+h.y,r.z+h.z),s[c]=l,n.setXY(c,n.getY(c)*1.4,l*3.8)}return o.setAttribute("aGrow",new L(s,1)),o.computeVertexNormals(),o}function ze(e=2.05,t=1.08,a=.65,o=.12,i=18,n=14){const s=[],r=[],h=[],c=[],l=[];for(let g=0;g<=n;g++){const m=g/n,w=1+.045*Math.sin(m*Math.PI*10)*ka(.15,.85,m),E=Math.sin(Math.pow(m,.62)*Math.PI)*w,T=t*.5*E;for(let _=0;_<=i;_++){const y=_/i*2-1,C=y*T+o*Math.sin(m*Math.PI),S=m*e,R=-Math.pow(m,1.75)*a+Math.abs(y)*.11*E;s.push(C,R,S),r.push(_/i*.85,m*1.15),h.push(_/i,m),c.push(m)}}const u=i+1;for(let g=0;g<n;g++)for(let m=0;m<i;m++){const w=g*u+m,E=w+1,T=w+u,_=T+1;l.push(w,E,_,w,_,T)}const d=new yt;return d.setAttribute("position",new St(s,3)),d.setAttribute("uv",new St(r,2)),d.setAttribute("aLeafUv",new St(h,2)),d.setAttribute("aGrow",new St(c,1)),d.setIndex(l),d.computeVertexNormals(),d}function Fa(e){const t=[{label:"To7fa",rtl:!1,minT:.88,maxT:1,targetAngle:.32,u:0,v:.82,uSpan:.58,vSpan:.22,faceInward:!1},{label:"تحفه",rtl:!0,minT:.86,maxT:1,targetAngle:3.12,u:0,v:.82,uSpan:.66,vSpan:.24,faceInward:!0},{label:"تحفه",rtl:!0,minT:.16,maxT:.36,targetAngle:-2.42,u:0,v:.83,uSpan:.72,vSpan:.24,faceInward:!0},{label:"To7fa",rtl:!1,minT:.24,maxT:.48,targetAngle:2.38,u:0,v:.82,uSpan:.64,vSpan:.23,faceInward:!0},{label:"تحفه",rtl:!0,minT:.86,maxT:1,targetAngle:1.55,u:0,v:.81,uSpan:.64,vSpan:.24,faceInward:!1},{label:"To7fa",rtl:!1,minT:.86,maxT:1,targetAngle:-1.68,u:0,v:.81,uSpan:.62,vSpan:.23,faceInward:!1}],a=new Set,o=(i,n)=>{let s=(i-n)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),Math.abs(s)};return t.map(i=>{let n=null,s=1/0;for(const r of e){if(a.has(r.index)||r.t<i.minT||r.t>i.maxT)continue;const h=o(r.angle,i.targetAngle);h<s&&(s=h,n=r)}return n&&a.add(n.index),{...i,spec:n}}).filter(i=>i.spec)}const Na=`
  attribute vec3 aBudPos;
  attribute vec3 aBudNormal;
  attribute vec2 aPetalUv;
  attribute vec4 aMeta; // t, openDelay, hueShift, brightness

  uniform float uBloom;
  uniform float uReveal;
  uniform float uTime;

  varying vec2 vUv;
  varying vec2 vPetalUv;
  varying vec4 vMeta;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  float easeOutCubic(float x) {
    float inv = 1.0 - clamp(x, 0.0, 1.0);
    return 1.0 - inv * inv * inv;
  }

  float easeInOutCubic(float x) {
    x = clamp(x, 0.0, 1.0);
    return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0;
  }

  void main() {
    vUv = uv;
    vPetalUv = aPetalUv;
    vMeta = aMeta;

    // Cascade opening slightly from outer petals into the ruffled center heart
    float localBloom = clamp((uBloom - aMeta.y) / (1.0 - aMeta.y * 0.85), 0.0, 1.0);
    float easedBloom = easeInOutCubic(localBloom);

    vec3 pos = mix(aBudPos, position, easedBloom);
    vec3 nrm = normalize(mix(aBudNormal, normal, easedBloom));

    // Gentle alive velvet breathing sway (stronger toward petal rims)
    float breathPhase = uTime * 0.65 + aMeta.x * 4.2 + aMeta.z * 18.0;
    float edgeWeight = pow(aPetalUv.y, 1.6);
    float breath = sin(breathPhase) * 0.045 * edgeWeight * (0.25 + 0.75 * easedBloom);
    float flutter = cos(uTime * 0.42 + aPetalUv.x * 6.2831 + aMeta.z * 12.0) * 0.018 * edgeWeight * easedBloom;
    pos += nrm * (breath + flutter);

    // Subtle rising assembly scale during initial reveal
    float rScale = mix(0.82, 1.0, easeOutCubic(uReveal));
    pos *= rScale;

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * nrm);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Ba=`
  uniform sampler2D uTextMap;
  uniform float uReveal;
  uniform float uBloom;
  uniform float uTime;

  varying vec2 vUv;
  varying vec2 vPetalUv;
  varying vec4 vMeta;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    float u = vPetalUv.x;
    float v = vPetalUv.y;
    float layerT = vMeta.x; // 0 inner dark plum heart, 1 outer velvet violet rim
    float hueShift = vMeta.z;
    float brightness = vMeta.w;

    // Soft organic rounded petal boundary (rounded garden-rose shape via elliptical corner fade)
    float uCentered = (u - 0.5) * 2.0; // -1..1
    float cornerRound = 1.0 - smoothstep(0.62, 1.02, abs(uCentered) * smoothstep(0.45, 1.0, v) + max(0.0, v - 0.72) * 1.15);
    float sideFade = smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.93, u);
    float baseFade = smoothstep(0.0, 0.11, v);
    float tipFade = smoothstep(1.0, 0.90, v);
    float petalMask = sideFade * baseFade * tipFade * mix(1.0, cornerRound, 0.55);

    if (petalMask < 0.08) discard;

    // Sample curved typographic multilingual layer
    vec4 textSample = texture2D(uTextMap, vUv);
    float textAlpha = smoothstep(0.06, 0.82, textSample.a);

    // Deep dark purple garden-rose palette matched to the user's reference photos:
    // aubergine core -> rich royal plum -> luminous amethyst ink -> moonlit lilac highlight
    vec3 deepAubergine = vec3(0.085, 0.012, 0.145);
    vec3 royalPlum     = vec3(0.27, 0.048, 0.40);
    vec3 velvetViolet  = vec3(0.54, 0.17, 0.72);
    vec3 amethystGlow  = vec3(0.76, 0.39, 0.90);
    vec3 moonLilac     = vec3(0.94, 0.80, 1.00);

    // Slight cool/plum variation across petals for crisp layered separation
    vec3 shiftTint = mix(vec3(0.90, 0.84, 1.08), vec3(1.10, 0.82, 1.03), clamp(hueShift * 3.5 + 0.5, 0.0, 1.0));

    // Velvety dark body gradient: darkest deep inside the cup & core, richer on outer belly
    float bodyGrad = smoothstep(0.05, 0.90, v) * (0.35 + 0.65 * layerT);
    vec3 velvetColor = mix(deepAubergine, royalPlum, bodyGrad) * shiftTint * brightness;

    // Two-sided lighting + Fresnel rim catchlight along ruffled velvet lips
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    float ndv = abs(dot(N, V));
    float fresnel = pow(1.0 - ndv, 2.2);

    vec3 moonLightDir = normalize(vec3(0.32, 0.85, 0.42));
    float diffuse = 0.38 + 0.62 * abs(dot(N, moonLightDir));
    velvetColor *= (0.68 + 0.52 * diffuse);

    // Delicate glowing rim along the top ruffled lip of every petal
    float lipHighlight = smoothstep(0.66, 0.97, v) * (0.32 + 0.68 * fresnel);
    float sideRim = (smoothstep(0.11, 0.0, u) + smoothstep(0.89, 1.0, u)) * 0.42;
    float rimIntensity = clamp(lipHighlight + sideRim * v, 0.0, 1.0);

    // Crisp luminous typographic phrases woven directly along the petal curve
    vec3 inkColor = mix(velvetViolet, amethystGlow, smoothstep(0.16, 0.88, v) * (0.50 + 0.50 * layerT));
    inkColor = mix(inkColor, moonLilac, rimIntensity * 0.72);
    inkColor *= shiftTint * (0.98 + 0.30 * brightness);

    // Gentle moonlight sheen sweeping across petals
    float sheen = 0.95 + 0.07 * sin(uTime * 0.7 + layerT * 5.0 + v * 3.2);
    inkColor *= sheen;

    // Non-premultiplied composition (works crisply with NormalBlending + depthWrite: true)
    // Solid dark-plum velvet base gives authentic 3D rose depth with glowing woven typography!
    vec3 finalColor = mix(velvetColor, inkColor * 1.18, clamp(textAlpha * (0.88 + 0.25 * lipHighlight), 0.0, 1.0));

    // Delicate moonlit lilac trace along ruffled upper edge
    float lipGlowLine = smoothstep(0.86, 0.95, v) * smoothstep(1.0, 0.96, v) * sideFade * (0.28 + 0.52 * fresnel);
    finalColor += moonLilac * lipGlowLine * 0.52 + velvetViolet * fresnel * 0.14;

    // Gentle internal pulse while bud is closed
    finalColor += velvetViolet * (1.0 - uBloom) * 0.16 * textAlpha;

    float revealAlpha = smoothstep(0.0, 1.0, uReveal);
    float finalAlpha = clamp((0.88 + 0.10 * (1.0 - v * 0.45) + textAlpha * 0.10) * petalMask, 0.0, 0.99) * revealAlpha;

    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`,Ga=`
  attribute float aGrow;
  uniform float uGrow;
  uniform float uTime;

  varying vec2 vUv;
  varying float vGrow;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vGrow = aGrow;
    vec3 pos = position;
    // Slight organic sway at bottom of stem / tip of leaves
    pos.x += sin(uTime * 0.65 + pos.y * 0.55) * 0.025 * aGrow;
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,ja=`
  uniform sampler2D uTextMap;
  uniform float uGrow;
  uniform float uTime;

  varying vec2 vUv;
  varying float vGrow;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    float mask = smoothstep(uGrow + 0.015, uGrow - 0.07, vGrow);
    if (mask < 0.01) discard;

    vec4 txt = texture2D(uTextMap, vUv);
    float textAlpha = smoothstep(0.08, 0.84, txt.a);

    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float fresnel = pow(1.0 - ndv, 2.0);

    vec3 deepForest = vec3(0.05, 0.24, 0.15);
    vec3 emerald    = vec3(0.22, 0.78, 0.50);
    vec3 mintGlow   = vec3(0.58, 0.99, 0.76);

    // Bright luminous edge right at the growing tip
    float tipGlow = smoothstep(0.14, 0.0, abs(uGrow - vGrow)) * step(uGrow, 0.985) * 0.95;
    vec3 col = deepForest * 0.68 + mix(emerald, mintGlow, fresnel * 0.68 + tipGlow * 0.55) * (textAlpha * 1.38 + fresnel * 0.34 + tipGlow * 0.52);
    col *= 0.94 + 0.08 * sin(uTime * 0.8 + vGrow * 4.0);

    float alpha = clamp(0.46 + textAlpha * 0.86 + fresnel * 0.28 + tipGlow * 0.34, 0.0, 0.98) * mask;
    gl_FragColor = vec4(col, alpha);
  }
`,Ua=`
  uniform sampler2D uTextMap;
  uniform float uGrow;
  uniform float uTime;

  varying vec2 vUv;
  varying vec2 vLeafUv;
  varying float vGrow;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    float growthMask = smoothstep(uGrow + 0.02, uGrow - 0.12, vGrow);
    if (growthMask < 0.01) discard;

    float u = vLeafUv.x;
    float v = vLeafUv.y;

    float edgeDist = min(u, 1.0 - u);
    float edgeFade = smoothstep(0.0, 0.08, edgeDist) * smoothstep(1.0, 0.9, v) * smoothstep(0.0, 0.05, v);
    if (edgeFade < 0.01) discard;

    vec4 txt = texture2D(uTextMap, vUv);
    float textAlpha = smoothstep(0.08, 0.82, txt.a);

    // Glowing emerald midrib & delicate leaf outline echo the video's iconic leaves
    float midrib = exp(-pow((u - 0.5) / 0.026, 2.0)) * (1.0 - v * 0.2);
    float outline = (smoothstep(0.085, 0.015, edgeDist) * smoothstep(0.0, 0.018, edgeDist)) * (0.4 + 0.6 * v);

    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float fresnel = pow(1.0 - ndv, 2.2);

    vec3 darkLeaf = vec3(0.06, 0.26, 0.16);
    vec3 jade     = vec3(0.24, 0.80, 0.52);
    vec3 mintRim  = vec3(0.64, 1.00, 0.80);

    vec3 col = darkLeaf * 0.65
      + mix(jade, mintRim, fresnel * 0.55 + v * 0.28) * textAlpha * 1.35
      + mintRim * (midrib * 0.92 + outline * 0.96);

    col *= 0.94 + 0.08 * sin(uTime * 0.75 + v * 4.5);

    float alpha = clamp((0.36 + textAlpha * 0.86 + midrib * 0.78 + outline * 0.82) * edgeFade, 0.0, 0.96) * growthMask;
    gl_FragColor = vec4(col, alpha);
  }
`,Wa=`
  attribute vec2 aLeafUv;
  attribute float aGrow;
  uniform float uGrow;
  uniform float uTime;

  varying vec2 vUv;
  varying vec2 vLeafUv;
  varying float vGrow;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vLeafUv = aLeafUv;
    vGrow = aGrow;
    vec3 pos = position;
    pos.y += sin(uTime * 0.7 + pos.z * 1.8) * 0.03 * aGrow;
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Ya=`
  attribute vec3 aStartPos;
  attribute vec3 aTargetPos;
  attribute vec4 aAtlasUv;  // uOffset, vOffset, uScale, vScale
  attribute vec4 aSeed;     // delay, speed, isGreen, phase

  uniform float uProgress;
  uniform float uFade;
  uniform float uTime;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vIsGreen;
  varying float vShimmer;

  float easeInOutQuint(float t) {
    t = clamp(t, 0.0, 1.0);
    return t < 0.5 ? 16.0 * t * t * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 5.0) / 2.0;
  }

  void main() {
    vUv = uv * aAtlasUv.zw + aAtlasUv.xy;
    vIsGreen = aSeed.z;

    float delay = aSeed.x;
    float p = clamp((uProgress - delay) / (1.0 - delay * 0.75), 0.0, 1.0);
    float e = easeInOutQuint(p);

    // Spiral swirl trajectory converging gracefully into bud & stem
    float swirlAngle = (1.0 - e) * (2.6 + aSeed.y * 2.2);
    float c = cos(swirlAngle);
    float s = sin(swirlAngle);

    vec3 basePos = mix(aStartPos, aTargetPos, e);
    vec3 swirled = vec3(
      basePos.x * c - basePos.z * s,
      basePos.y + sin(e * 3.14159 + aSeed.w) * (1.0 - e) * 0.85,
      basePos.x * s + basePos.z * c
    );

    // Billboard facing camera cleanly for sharp readability during convergence
    vec4 mvCenter = viewMatrix * vec4(swirled, 1.0);
    float scalePulse = 0.85 + 0.18 * sin(uTime * 2.2 + aSeed.w);
    float distFade = smoothstep(-28.0, -3.2, mvCenter.z);
    vec2 cardSize = vec2(1.45, 0.28) * mix(1.35, 0.42, e) * scalePulse;

    mvCenter.xy += position.xy * cardSize;
    gl_Position = projectionMatrix * mvCenter;

    vShimmer = 0.72 + 0.28 * sin(uTime * 3.2 + aSeed.w * 2.0);
    // Fade in early, dissolve softly as the sculpted typographic rose takes center stage
    float intro = smoothstep(0.0, 0.12, uProgress + 0.08 - delay * 0.4);
    vAlpha = intro * uFade * distFade * (0.58 + 0.42 * (1.0 - e));
  }
`,Za=`
  uniform sampler2D uAtlas;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vIsGreen;
  varying float vShimmer;

  void main() {
    vec4 tex = texture2D(uAtlas, vUv);
    float a = tex.a * vAlpha;
    if (a < 0.015) discard;

    vec3 orchidCol = vec3(0.84, 0.52, 0.98);
    vec3 deepViolet = vec3(0.62, 0.24, 0.82);
    vec3 mintCol = vec3(0.42, 0.94, 0.68);

    vec3 petalTint = mix(deepViolet, orchidCol, vShimmer);
    vec3 col = mix(petalTint, mintCol, vIsGreen) * (0.95 + 0.35 * vShimmer);
    gl_FragColor = vec4(col, a);
  }
`,Ha=`
  attribute vec3 aBudPos;
  attribute vec3 aBudNormal;
  attribute vec4 aMeta; // t, openDelay, hueShift, vNorm

  uniform float uBloom;
  uniform float uReveal;
  uniform float uTime;

  varying vec2 vUv;

  float easeInOutCubic(float x) {
    x = clamp(x, 0.0, 1.0);
    return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0;
  }

  float easeOutCubic(float x) {
    float inv = 1.0 - clamp(x, 0.0, 1.0);
    return 1.0 - inv * inv * inv;
  }

  void main() {
    vUv = uv;
    float localBloom = clamp((uBloom - aMeta.y) / (1.0 - aMeta.y * 0.85), 0.0, 1.0);
    float easedBloom = easeInOutCubic(localBloom);
    vec3 pos = mix(aBudPos, position, easedBloom);
    vec3 nrm = normalize(mix(aBudNormal, normal, easedBloom));

    // Exact match to petal breathing sway so decals stay glued flush on the surface
    float breathPhase = uTime * 0.65 + aMeta.x * 4.2 + aMeta.z * 18.0;
    float edgeWeight = pow(aMeta.w, 1.6);
    float breath = sin(breathPhase) * 0.045 * edgeWeight * (0.25 + 0.75 * easedBloom);
    pos += nrm * breath;

    pos *= mix(0.82, 1.0, easeOutCubic(uReveal));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,Va=`
  uniform sampler2D uEggMap;
  uniform float uTime;
  uniform float uPhase;
  uniform float uAlpha;
  uniform float uBoost;

  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uEggMap, vUv);
    if (tex.a < 0.01) discard;

    // Gentle pearl-gold shimmer so "To7fa" / "تحفه" whispers like a hidden gem
    float twinkle = 0.84 + 0.24 * sin(uTime * 2.1 + uPhase);
    vec3 champagne = vec3(1.0, 0.90, 0.68);
    vec3 pearlWhite = vec3(1.0, 0.98, 0.93);
    vec3 col = mix(champagne, pearlWhite, tex.a * 0.68) * (twinkle + uBoost * 0.9);

    gl_FragColor = vec4(col, tex.a * uAlpha * (0.88 + uBoost * 0.35));
  }
`,ht=25,J=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ie=document.getElementById("scene"),ae=document.getElementById("intro-name"),se=document.getElementById("quote-group"),Kt=document.getElementById("controls"),Rt=document.getElementById("btn-pause"),Ka=document.getElementById("btn-replay"),j=new ia({canvas:Ie,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1});j.setPixelRatio(Math.min(window.devicePixelRatio||1,2));j.setSize(window.innerWidth,window.innerHeight,!1);j.setClearColor(262407,1);j.toneMapping=sa;j.toneMappingExposure=1.12;const mt=new na;mt.fog=new ra(393739,.022);const tt=new la(42,window.innerWidth/window.innerHeight,.1,120);tt.position.set(0,.4,11.2);const z=new fa(tt,j.domElement);z.enableDamping=!0;z.dampingFactor=.06;z.enablePan=!1;z.minDistance=2.6;z.maxDistance=18;z.minPolarAngle=.14;z.maxPolarAngle=Math.PI*.86;z.target.set(0,-1.2,0);z.enabled=!1;const V=Math.min(j.capabilities.getMaxAnisotropy(),8);function Xa(e){return Math.max(0,Math.min(1,e))}function H(e,t,a){const o=Xa((a-e)/(t-e));return o*o*(3-2*o)}function Fe(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const qa=Re(V),Ne=Oe(V),nt=Le(V),Be=Ea();let It=zt("To7fa",!1,V),Ft=zt("تحفه",!0,V);const Y=new Pe;mt.add(Y);const Ge=Ra(44),$a=Oa(Ge,34,22),ut=new bt({vertexShader:Na,fragmentShader:Ba,uniforms:{uTextMap:{value:qa},uBloom:{value:0},uReveal:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!0,side:Wt,blending:Ut}),je=new st($a,ut);je.renderOrder=2;Y.add(je);const Qa=new ca(.32,16,12),Ue=new ha({color:1442591,transparent:!0,opacity:.92}),ne=new st(Qa,Ue);ne.position.set(0,.45,0);ne.scale.set(1,.72,1);Y.add(ne);const _t=za(),Ja=Ia(_t,64,14),xt=new bt({vertexShader:Ga,fragmentShader:ja,uniforms:{uTextMap:{value:Ne},uGrow:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!0,side:Wt}),We=new st(Ja,xt);We.renderOrder=1;Y.add(We);const wt=new bt({vertexShader:Wa,fragmentShader:Ua,uniforms:{uTextMap:{value:Ne},uGrow:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,side:Wt}),Ye=new Pe,to=ze(1.68,.54,.44,.03,12,12);for(let e=0;e<5;e++){const t=new st(to,wt),a=e/5*Math.PI*2+.32;t.position.set(Math.sin(a)*.22,-.44,Math.cos(a)*.22),t.rotation.order="YXZ",t.rotation.y=a,t.rotation.x=.62,t.renderOrder=1,Ye.add(t)}Y.add(Ye);const Z=[{t:.3,len:2.35,width:1.38,droop:.42,side:.12,rotY:1.28,rotX:.28,rotZ:-.92},{t:.56,len:2.15,width:1.26,droop:.38,side:-.1,rotY:-1.24,rotX:.26,rotZ:.9},{t:.76,len:1.65,width:1,droop:.32,side:.08,rotY:.78,rotX:.32,rotZ:-.78}];Z.forEach(e=>{const t=_t.getPointAt(e.t),a=new st(ze(e.len,e.width,e.droop,e.side,18,14),wt);a.position.copy(t),a.rotation.order="YXZ",a.rotation.y=e.rotY,a.rotation.x=e.rotX,a.rotation.z=e.rotZ,a.renderOrder=1,Y.add(a)});const Xt=[],vt=[],Ze=Fa(Ge);Ze.forEach((e,t)=>{const{geometry:a}=La(e.spec,e.u,e.v,e.uSpan,e.vSpan,.115,e.faceInward),o=new bt({vertexShader:Ha,fragmentShader:Va,uniforms:{uEggMap:{value:e.rtl?Ft:It},uTime:{value:0},uPhase:{value:t*1.17},uBloom:{value:0},uReveal:{value:0},uAlpha:{value:1},uBoost:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,side:Wt,blending:Ut}),i=new st(a,o);i.renderOrder=5,i.userData.eggIndex=t,Y.add(i),Xt.push(i),vt.push(0)});const eo=_t.getPointAt(Z[0].t),qt=new v(0,.14,Z[0].len*.56);qt.applyEuler(new Te(Z[0].rotX,Z[0].rotY,Z[0].rotZ,"YXZ"));qt.add(eo);qt.z+=.12;const Nt=new Se({map:It,color:16773065,transparent:!0,opacity:0,depthWrite:!1,blending:Ut}),Mt=new Ae(Nt);Mt.scale.set(.84,.42,1);Mt.position.copy(qt);Mt.renderOrder=6;Y.add(Mt);const ao=_t.getPointAt(Z[1].t),$t=new v(0,.16,Z[1].len*.52);$t.applyEuler(new Te(Z[1].rotX,Z[1].rotY,Z[1].rotZ,"YXZ"));$t.add(ao);$t.z+=.14;const Bt=new Se({map:Ft,color:16773065,transparent:!0,opacity:0,depthWrite:!1,blending:Ut}),Pt=new Ae(Bt);Pt.scale.set(.92,.46,1);Pt.position.copy($t);Pt.renderOrder=6;Y.add(Pt);const it=1850,F=Fe(7731),re=new ua(1,1),Q=new da;Q.index=re.index;Q.attributes.position=re.attributes.position;Q.attributes.uv=re.attributes.uv;Q.instanceCount=it;const Ot=new Float32Array(it*3),et=new Float32Array(it*3),pt=new Float32Array(it*4),ft=new Float32Array(it*4);for(let e=0;e<it;e++){const t=e>it*.78,a=F()*Math.PI*2,o=Math.acos(2*F()-1),i=6.5+F()*14.5;if(Ot[e*3]=i*Math.sin(o)*Math.cos(a),Ot[e*3+1]=(F()-.5)*14+(t?-3:.8),Ot[e*3+2]=i*Math.sin(o)*Math.sin(a),t){const l=F(),u=_t.getPointAt(l),d=.08+F()*.25,g=F()*Math.PI*2;et[e*3]=u.x+Math.cos(g)*d,et[e*3+1]=u.y,et[e*3+2]=u.z+Math.sin(g)*d}else{const l=F(),u=Math.sin(Math.pow(l,.7)*Math.PI)*(.35+F()*1.15),d=F()*Math.PI*2;et[e*3]=Math.cos(d)*u,et[e*3+1]=l*2.2-.2,et[e*3+2]=Math.sin(d)*u}const n=Math.floor(F()*nt.count),s=n%nt.cols,r=Math.floor(n/nt.cols),h=1/nt.cols,c=1/nt.rows;pt[e*4]=s*h,pt[e*4+1]=1-(r+1)*c,pt[e*4+2]=h,pt[e*4+3]=c,ft[e*4]=F()*.34,ft[e*4+1]=F(),ft[e*4+2]=t||F()>.88?1:0,ft[e*4+3]=F()*Math.PI*2}Q.setAttribute("aStartPos",new Yt(Ot,3));Q.setAttribute("aTargetPos",new Yt(et,3));Q.setAttribute("aAtlasUv",new Yt(pt,4));Q.setAttribute("aSeed",new Yt(ft,4));const dt=new bt({vertexShader:Ya,fragmentShader:Za,uniforms:{uAtlas:{value:nt.texture},uProgress:{value:0},uFade:{value:1},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:oe}),Qt=new st(Q,dt);Qt.frustumCulled=!1;Qt.renderOrder=3;mt.add(Qt);const le=260,Et=Fe(9091),Lt=new Float32Array(le*3),at=new Float32Array(le*3);for(let e=0;e<le;e++){const t=6.5+Et()*22,a=Et()*Math.PI*2,o=Math.acos(2*Et()-1);Lt[e*3]=t*Math.sin(o)*Math.cos(a),Lt[e*3+1]=t*Math.cos(o)-.8,Lt[e*3+2]=t*Math.sin(o)*Math.sin(a),Et()>.8?(at[e*3]=1,at[e*3+1]=.93,at[e*3+2]=.78):(at[e*3]=.86,at[e*3+1]=.78,at[e*3+2]=1)}const ce=new yt;ce.setAttribute("position",new L(Lt,3));ce.setAttribute("color",new L(at,3));const oo=new Ee({size:.16,map:Be,vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,blending:oe}),He=new De(ce,oo);mt.add(He);const Tt=64,q=new Float32Array(Tt*3),lt=[],gt=new Float32Array(Tt);for(let e=0;e<Tt;e++)lt.push(new v),q[e*3+1]=-999;const Jt=new yt;Jt.setAttribute("position",new L(q,3));const io=new Ee({size:.24,map:Be,color:16772024,transparent:!0,opacity:.95,depthWrite:!1,blending:oe}),so=new De(Jt,io);mt.add(so);let ge=0;function no(e){for(let t=0;t<20;t++){const a=ge%Tt;ge++,q[a*3]=e.x,q[a*3+1]=e.y,q[a*3+2]=e.z,lt[a].set((Math.random()-.5)*1.4,(Math.random()-.25)*1.4,(Math.random()-.5)*1.4),gt[a]=1}Jt.attributes.position.needsUpdate=!0}const ve=new v,xe=new v,Dt=new v,Ct=new v;function ro(){const e=window.innerWidth/Math.max(window.innerHeight,1);return e<1.18?1+(1.18-e)*.9:1}function Ve(e,t,a){const o=ro(),i=[{t:0,pos:[0,.4,11.4*o],target:[0,.3,0]},{t:3.2,pos:[1.4,.6,9.6*o],target:[0,.35,0]},{t:5.8,pos:[.6,1.3,9.8*o],target:[0,-.15,0]},{t:9.8,pos:[.45,5.1,7.2*o],target:[0,.85,0]},{t:13,pos:[1.25,3.85,4.15],target:[0,.95,.1]},{t:15.8,pos:[2.2,-1.25,4.6],target:[0,.05,0]},{t:19.8,pos:[-.25,4.35,8.2*o],target:[0,.62,0]},{t:25,pos:[0,4.25,13*o],target:[0,-1.85,0]}];if(e<=i[0].t){t.set(...i[0].pos),a.set(...i[0].target);return}const n=i[i.length-1];if(e>=n.t){t.set(...n.pos),a.set(...n.target);return}for(let s=0;s<i.length-1;s++){const r=i[s],h=i[s+1];if(e>=r.t&&e<=h.t){const c=H(r.t,h.t,e);Dt.set(...r.pos),Ct.set(...h.pos),t.lerpVectors(Dt,Ct,c),Dt.set(...r.target),Ct.set(...h.target),a.lerpVectors(Dt,Ct,c);return}}}const we=new URLSearchParams(window.location.search),Gt=we.has("t")?parseFloat(we.get("t")):null;let M=J?ht:0;Number.isFinite(Gt)&&(M=Math.max(0,Math.min(ht,Gt)));let X=M,$=!1,jt=J||Number.isFinite(Gt)&&Gt>=ht;function Ke(){Rt.setAttribute("aria-label",$?"Play":"Pause"),Rt.setAttribute("title",$?"Play":"Pause"),Rt.innerHTML=$?'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><polygon points="8,5.5 19,12 8,18.5"></polygon></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><line x1="9" y1="6" x2="9" y2="18"></line><line x1="15" y1="6" x2="15" y2="18"></line></svg>'}function lo(){M=0,$=!1,jt=!1,z.enabled=!1,se.classList.remove("visible"),ae.classList.remove("visible"),Kt.classList.remove("revealed"),Y.rotation.y=0,Ke()}Rt.addEventListener("click",()=>{$=!$,Ke()});Ka.addEventListener("click",lo);z.addEventListener("start",()=>{M>5&&(jt=!0,Kt.classList.add("revealed"))});const ye=new ma,ee=new B;j.domElement.addEventListener("pointerdown",e=>{M>5.2&&!z.enabled&&(z.enabled=!0);const t=j.domElement.getBoundingClientRect();ee.x=(e.clientX-t.left)/t.width*2-1,ee.y=-((e.clientY-t.top)/t.height)*2+1,ye.setFromCamera(ee,tt);const a=ye.intersectObjects([...Xt,Mt,Pt],!1);if(a.length>0){const o=a[0];no(o.point);const i=o.object.userData.eggIndex;typeof i=="number"&&(vt[i]=1)}});j.domElement.addEventListener("pointerup",e=>{e.pointerType==="touch"&&performance.now()});Ie.addEventListener("webglcontextlost",e=>{e.preventDefault()});function Xe(){const e=window.innerWidth,t=Math.max(window.innerHeight,1);tt.aspect=e/t,tt.updateProjectionMatrix(),j.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),j.setSize(e,t,!1)}window.addEventListener("resize",Xe);window.addEventListener("orientationchange",()=>setTimeout(Xe,120));Ve(M,tt.position,z.target);M>=21.8&&se.classList.add("visible");M>=24&&(z.enabled=!0,Kt.classList.add("revealed"));document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{const e=Re(V),t=Oe(V),a=Le(V),o=zt("To7fa",!1,V),i=zt("تحفه",!0,V);ut.uniforms.uTextMap.value.dispose(),ut.uniforms.uTextMap.value=e,xt.uniforms.uTextMap.value.dispose(),xt.uniforms.uTextMap.value=t,wt.uniforms.uTextMap.value=t,dt.uniforms.uAtlas.value.dispose(),dt.uniforms.uAtlas.value=a.texture,Xt.forEach((n,s)=>{n.material.uniforms.uEggMap.value=Ze[s].rtl?i:o}),Nt.map=o,Nt.needsUpdate=!0,Bt.map=i,Bt.needsUpdate=!0,It.dispose(),Ft.dispose(),It=o,Ft=i});let be=performance.now();function qe(e){requestAnimationFrame(qe);const t=Math.min((e-be)/1e3,.05);be=e,$||(X+=J?t*.25:t,M<ht&&(M=Math.min(ht,M+t)));const a=H(0,4.4,M),o=1-H(3.4,6.2,M),i=H(2,4.5,M),n=H(2.4,5.4,M),s=H(3.8,6.2,M),r=H(5,10.6,M);ut.uniforms.uBloom.value=r,ut.uniforms.uReveal.value=i,ut.uniforms.uTime.value=X,Ue.opacity=.88*i,xt.uniforms.uGrow.value=n,xt.uniforms.uTime.value=X,wt.uniforms.uGrow.value=s,wt.uniforms.uTime.value=X,dt.uniforms.uProgress.value=a,dt.uniforms.uFade.value=o,dt.uniforms.uTime.value=X,Qt.visible=o>.01;const h=H(4.2,6.6,M);Xt.forEach((l,u)=>{vt[u]=Math.max(0,vt[u]-t*1.4),l.material.uniforms.uBloom.value=r,l.material.uniforms.uReveal.value=h,l.material.uniforms.uTime.value=X,l.material.uniforms.uBoost.value=vt[u]}),Nt.opacity=H(5.6,7.6,M)*(.76+.16*Math.sin(X*1.9)),Bt.opacity=H(6.2,8.2,M)*(.8+.16*Math.sin(X*1.7+1.4)),!$&&!jt&&!J?Y.rotation.y+=t*(M>17?.16:.11):!$&&M>=ht&&!J&&(Y.rotation.y+=t*.07),He.rotation.y=X*.014;let c=!1;for(let l=0;l<Tt;l++)gt[l]>0&&(c=!0,gt[l]=Math.max(0,gt[l]-t*1.15),q[l*3]+=lt[l].x*t,q[l*3+1]+=lt[l].y*t,q[l*3+2]+=lt[l].z*t,lt[l].multiplyScalar(.96),gt[l]<=0&&(q[l*3+1]=-999));c&&(Jt.attributes.position.needsUpdate=!0),!J&&M>=.15&&M<=2.35?ae.classList.add("visible"):ae.classList.remove("visible"),M>=21.8&&se.classList.add("visible"),M>=24&&(z.enabled=!0,Kt.classList.add("revealed")),jt||(Ve(M,ve,xe),tt.position.lerp(ve,J?1:Math.min(1,t*3.8)),z.target.lerp(xe,J?1:Math.min(1,t*3.8))),z.update(),j.render(mt,tt)}requestAnimationFrame(qe);
