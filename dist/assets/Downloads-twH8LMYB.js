import{j as n,m as c,A as W}from"./framer-motion-BL0l7jyO.js";import{r as $,L as xe}from"./react-vendor-BDu7QTk1.js";import{g as fe,a as H,_ as ge,b as we,c as ye,F as _e,d as be,C as ve,r as K,S as Ne}from"./firebase-C0Y1UK-2.js";import{a as q}from"./firebase-CLlS1BDx.js";import{t as Re,u as T,j as z,d as ke,v as F,s as D,w as S,l as G,c as L,b as je,g as Te,x as Ie,y as Ee,z as Oe,A as De,m as Ae,B as Pe,C as Ue,D as Ce}from"./index-C2_38WsD.js";import{S as Fe,F as Se}from"./SEO-8K3rZdcc.js";import"./helmet-AO4sRF0l.js";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ne="firebasestorage.googleapis.com",se="storageBucket",Le=2*60*1e3,Me=10*60*1e3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x extends _e{constructor(t,s,r=0){super(M(t),`Firebase Storage: ${s} (${M(t)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,x.prototype)}get status(){return this.status_}set status(t){this.status_=t}_codeEquals(t){return M(t)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(t){this.customData.serverResponse=t,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var m;(function(e){e.UNKNOWN="unknown",e.OBJECT_NOT_FOUND="object-not-found",e.BUCKET_NOT_FOUND="bucket-not-found",e.PROJECT_NOT_FOUND="project-not-found",e.QUOTA_EXCEEDED="quota-exceeded",e.UNAUTHENTICATED="unauthenticated",e.UNAUTHORIZED="unauthorized",e.UNAUTHORIZED_APP="unauthorized-app",e.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",e.INVALID_CHECKSUM="invalid-checksum",e.CANCELED="canceled",e.INVALID_EVENT_NAME="invalid-event-name",e.INVALID_URL="invalid-url",e.INVALID_DEFAULT_BUCKET="invalid-default-bucket",e.NO_DEFAULT_BUCKET="no-default-bucket",e.CANNOT_SLICE_BLOB="cannot-slice-blob",e.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",e.NO_DOWNLOAD_URL="no-download-url",e.INVALID_ARGUMENT="invalid-argument",e.INVALID_ARGUMENT_COUNT="invalid-argument-count",e.APP_DELETED="app-deleted",e.INVALID_ROOT_OPERATION="invalid-root-operation",e.INVALID_FORMAT="invalid-format",e.INTERNAL_ERROR="internal-error",e.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(m||(m={}));function M(e){return"storage/"+e}function re(){const e="An unknown error occurred, please check the error payload for server response.";return new x(m.UNKNOWN,e)}function Ve(e){return new x(m.OBJECT_NOT_FOUND,"Object '"+e+"' does not exist.")}function He(e){return new x(m.QUOTA_EXCEEDED,"Quota for bucket '"+e+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function Be(){const e="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new x(m.UNAUTHENTICATED,e)}function We(){return new x(m.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function $e(e){return new x(m.UNAUTHORIZED,"User does not have permission to access '"+e+"'.")}function Ke(){return new x(m.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function qe(){return new x(m.CANCELED,"User canceled the upload/download.")}function ze(e){return new x(m.INVALID_URL,"Invalid URL '"+e+"'.")}function Ge(e){return new x(m.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+e+"'.")}function Xe(){return new x(m.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+se+"' property when initializing the app?")}function Ye(){return new x(m.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function V(e){return new x(m.INVALID_ARGUMENT,e)}function ie(){return new x(m.APP_DELETED,"The Firebase app was deleted.")}function Ze(e){return new x(m.INVALID_ROOT_OPERATION,"The operation '"+e+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function j(e){throw new x(m.INTERNAL_ERROR,"Internal error: "+e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class w{constructor(t,s){this.bucket=t,this.path_=s}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const t=encodeURIComponent;return"/b/"+t(this.bucket)+"/o/"+t(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(t,s){let r;try{r=w.makeFromUrl(t,s)}catch{return new w(t,"")}if(r.path==="")return r;throw Ge(t)}static makeFromUrl(t,s){let r=null;const i="([A-Za-z0-9.\\-_]+)";function a(_){_.path.charAt(_.path.length-1)==="/"&&(_.path_=_.path_.slice(0,-1))}const o="(/(.*))?$",u=new RegExp("^gs://"+i+o,"i"),d={bucket:1,path:3};function h(_){_.path_=decodeURIComponent(_.path)}const l="v[A-Za-z0-9_]+",p=s.replace(/[.]/g,"\\."),g="(/([^?#]*).*)?$",v=new RegExp(`^https?://${p}/${l}/b/${i}/o${g}`,"i"),b={bucket:1,path:3},I=s===ne?"(?:storage.googleapis.com|storage.cloud.google.com)":s,y="([^?#]*)",E=new RegExp(`^https?://${I}/${i}/${y}`,"i"),k=[{regex:u,indices:d,postModify:a},{regex:v,indices:b,postModify:h},{regex:E,indices:{bucket:1,path:2},postModify:h}];for(let _=0;_<k.length;_++){const O=k[_],U=O.regex.exec(t);if(U){const me=U[O.indices.bucket];let C=U[O.indices.path];C||(C=""),r=new w(me,C),O.postModify(r);break}}if(r==null)throw ze(t);return r}}class Je{constructor(t){this.promise_=Promise.reject(t)}getPromise(){return this.promise_}cancel(t=!1){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qe(e,t,s){let r=1,i=null,a=null,o=!1,u=0;function d(){return u===2}let h=!1;function l(...y){h||(h=!0,t.apply(null,y))}function p(y){i=setTimeout(()=>{i=null,e(v,d())},y)}function g(){a&&clearTimeout(a)}function v(y,...E){if(h){g();return}if(y){g(),l.call(null,y,...E);return}if(d()||o){g(),l.call(null,y,...E);return}r<64&&(r*=2);let k;u===1?(u=2,k=0):k=(r+Math.random())*1e3,p(k)}let b=!1;function I(y){b||(b=!0,g(),!h&&(i!==null?(y||(u=2),clearTimeout(i),p(0)):y||(u=1)))}return p(0),a=setTimeout(()=>{o=!0,I(!0)},s),I}function et(e){e(!1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tt(e){return e!==void 0}function nt(e){return typeof e=="object"&&!Array.isArray(e)}function ae(e){return typeof e=="string"||e instanceof String}function X(e,t,s,r){if(r<t)throw V(`Invalid value for '${e}'. Expected ${t} or greater.`);if(r>s)throw V(`Invalid value for '${e}'. Expected ${s} or less.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oe(e,t,s){let r=t;return s==null&&(r=`https://${t}`),`${s}://${r}/v0${e}`}function le(e){const t=encodeURIComponent;let s="?";for(const r in e)if(e.hasOwnProperty(r)){const i=t(r)+"="+t(e[r]);s=s+i+"&"}return s=s.slice(0,-1),s}var N;(function(e){e[e.NO_ERROR=0]="NO_ERROR",e[e.NETWORK_ERROR=1]="NETWORK_ERROR",e[e.ABORT=2]="ABORT"})(N||(N={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function st(e,t){const s=e>=500&&e<600,i=[408,429].indexOf(e)!==-1,a=t.indexOf(e)!==-1;return s||i||a}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(t,s,r,i,a,o,u,d,h,l,p,g=!0){this.url_=t,this.method_=s,this.headers_=r,this.body_=i,this.successCodes_=a,this.additionalRetryCodes_=o,this.callback_=u,this.errorCallback_=d,this.timeout_=h,this.progressCallback_=l,this.connectionFactory_=p,this.retry=g,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((v,b)=>{this.resolve_=v,this.reject_=b,this.start_()})}start_(){const t=(r,i)=>{if(i){r(!1,new A(!1,null,!0));return}const a=this.connectionFactory_();this.pendingConnection_=a;const o=u=>{const d=u.loaded,h=u.lengthComputable?u.total:-1;this.progressCallback_!==null&&this.progressCallback_(d,h)};this.progressCallback_!==null&&a.addUploadProgressListener(o),a.send(this.url_,this.method_,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&a.removeUploadProgressListener(o),this.pendingConnection_=null;const u=a.getErrorCode()===N.NO_ERROR,d=a.getStatus();if(!u||st(d,this.additionalRetryCodes_)&&this.retry){const l=a.getErrorCode()===N.ABORT;r(!1,new A(!1,null,l));return}const h=this.successCodes_.indexOf(d)!==-1;r(!0,new A(h,a))})},s=(r,i)=>{const a=this.resolve_,o=this.reject_,u=i.connection;if(i.wasSuccessCode)try{const d=this.callback_(u,u.getResponse());tt(d)?a(d):a()}catch(d){o(d)}else if(u!==null){const d=re();d.serverResponse=u.getErrorText(),this.errorCallback_?o(this.errorCallback_(u,d)):o(d)}else if(i.canceled){const d=this.appDelete_?ie():qe();o(d)}else{const d=Ke();o(d)}};this.canceled_?s(!1,new A(!1,null,!0)):this.backoffId_=Qe(t,s,this.timeout_)}getPromise(){return this.promise_}cancel(t){this.canceled_=!0,this.appDelete_=t||!1,this.backoffId_!==null&&et(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class A{constructor(t,s,r){this.wasSuccessCode=t,this.connection=s,this.canceled=!!r}}function it(e,t){t!==null&&t.length>0&&(e.Authorization="Firebase "+t)}function at(e,t){e["X-Firebase-Storage-Version"]="webjs/"+(t??"AppManager")}function ot(e,t){t&&(e["X-Firebase-GMPID"]=t)}function lt(e,t){t!==null&&(e["X-Firebase-AppCheck"]=t)}function ct(e,t,s,r,i,a,o=!0){const u=le(e.urlParams),d=e.url+u,h=Object.assign({},e.headers);return ot(h,t),it(h,s),at(h,a),lt(h,r),new rt(d,e.method,h,e.body,e.successCodes,e.additionalRetryCodes,e.handler,e.errorHandler,e.timeout,e.progressCallback,i,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ce(e){let t;try{t=JSON.parse(e)}catch{return null}return nt(t)?t:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ut(e){if(e.length===0)return null;const t=e.lastIndexOf("/");return t===-1?"":e.slice(0,t)}function dt(e,t){const s=t.split("/").filter(r=>r.length>0).join("/");return e.length===0?s:e+"/"+s}function ue(e){const t=e.lastIndexOf("/",e.length-2);return t===-1?e:e.slice(t+1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ht(e,t){return t}class f{constructor(t,s,r,i){this.server=t,this.local=s||t,this.writable=!!r,this.xform=i||ht}}let P=null;function pt(e){return!ae(e)||e.length<2?e:ue(e)}function mt(){if(P)return P;const e=[];e.push(new f("bucket")),e.push(new f("generation")),e.push(new f("metageneration")),e.push(new f("name","fullPath",!0));function t(a,o){return pt(o)}const s=new f("name");s.xform=t,e.push(s);function r(a,o){return o!==void 0?Number(o):o}const i=new f("size");return i.xform=r,e.push(i),e.push(new f("timeCreated")),e.push(new f("updated")),e.push(new f("md5Hash",null,!0)),e.push(new f("cacheControl",null,!0)),e.push(new f("contentDisposition",null,!0)),e.push(new f("contentEncoding",null,!0)),e.push(new f("contentLanguage",null,!0)),e.push(new f("contentType",null,!0)),e.push(new f("metadata","customMetadata",!0)),P=e,P}function xt(e,t){function s(){const r=e.bucket,i=e.fullPath,a=new w(r,i);return t._makeStorageReference(a)}Object.defineProperty(e,"ref",{get:s})}function ft(e,t,s){const r={};r.type="file";const i=s.length;for(let a=0;a<i;a++){const o=s[a];r[o.local]=o.xform(r,t[o.server])}return xt(r,e),r}function gt(e,t,s){const r=ce(t);return r===null?null:ft(e,r,s)}function wt(e,t,s,r){const i=ce(t);if(i===null||!ae(i.downloadTokens))return null;const a=i.downloadTokens;if(a.length===0)return null;const o=encodeURIComponent;return a.split(",").map(h=>{const l=e.bucket,p=e.fullPath,g="/b/"+o(l)+"/o/"+o(p),v=oe(g,s,r),b=le({alt:"media",token:h});return v+b})[0]}class yt{constructor(t,s,r,i){this.url=t,this.method=s,this.handler=r,this.timeout=i,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _t(e){if(!e)throw re()}function bt(e,t){function s(r,i){const a=gt(e,i,t);return _t(a!==null),wt(a,i,e.host,e._protocol)}return s}function vt(e){function t(s,r){let i;return s.getStatus()===401?s.getErrorText().includes("Firebase App Check token is invalid")?i=We():i=Be():s.getStatus()===402?i=He(e.bucket):s.getStatus()===403?i=$e(e.path):i=r,i.status=s.getStatus(),i.serverResponse=r.serverResponse,i}return t}function Nt(e){const t=vt(e);function s(r,i){let a=t(r,i);return r.getStatus()===404&&(a=Ve(e.path)),a.serverResponse=i.serverResponse,a}return s}function Rt(e,t,s){const r=t.fullServerUrl(),i=oe(r,e.host,e._protocol),a="GET",o=e.maxOperationRetryTime,u=new yt(i,a,bt(e,s),o);return u.errorHandler=Nt(t),u}class kt{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=N.NO_ERROR,this.sendPromise_=new Promise(t=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=N.ABORT,t()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=N.NETWORK_ERROR,t()}),this.xhr_.addEventListener("load",()=>{t()})})}send(t,s,r,i){if(this.sent_)throw j("cannot .send() more than once");if(this.sent_=!0,this.xhr_.open(s,t,!0),i!==void 0)for(const a in i)i.hasOwnProperty(a)&&this.xhr_.setRequestHeader(a,i[a].toString());return r!==void 0?this.xhr_.send(r):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw j("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw j("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw j("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw j("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(t){return this.xhr_.getResponseHeader(t)}addUploadProgressListener(t){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",t)}removeUploadProgressListener(t){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",t)}}class jt extends kt{initXhr(){this.xhr_.responseType="text"}}function Tt(){return new jt}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R{constructor(t,s){this._service=t,s instanceof w?this._location=s:this._location=w.makeFromUrl(s,t.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(t,s){return new R(t,s)}get root(){const t=new w(this._location.bucket,"");return this._newRef(this._service,t)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return ue(this._location.path)}get storage(){return this._service}get parent(){const t=ut(this._location.path);if(t===null)return null;const s=new w(this._location.bucket,t);return new R(this._service,s)}_throwIfRoot(t){if(this._location.path==="")throw Ze(t)}}function It(e){e._throwIfRoot("getDownloadURL");const t=Rt(e.storage,e._location,mt());return e.storage.makeRequestWithTokens(t,Tt).then(s=>{if(s===null)throw Ye();return s})}function Et(e,t){const s=dt(e._location.path,t),r=new w(e._location.bucket,s);return new R(e.storage,r)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ot(e){return/^[A-Za-z]+:\/\//.test(e)}function Dt(e,t){return new R(e,t)}function de(e,t){if(e instanceof B){const s=e;if(s._bucket==null)throw Xe();const r=new R(s,s._bucket);return t!=null?de(r,t):r}else return t!==void 0?Et(e,t):e}function At(e,t){if(t&&Ot(t)){if(e instanceof B)return Dt(e,t);throw V("To use ref(service, url), the first argument must be a Storage instance.")}else return de(e,t)}function Y(e,t){const s=t==null?void 0:t[se];return s==null?null:w.makeFromBucketSpec(s,e)}function Pt(e,t,s,r={}){e.host=`${t}:${s}`,e._protocol="http";const{mockUserToken:i}=r;i&&(e._overrideAuthToken=typeof i=="string"?i:ye(i,e.app.options.projectId))}class B{constructor(t,s,r,i,a){this.app=t,this._authProvider=s,this._appCheckProvider=r,this._url=i,this._firebaseVersion=a,this._bucket=null,this._host=ne,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=Le,this._maxUploadRetryTime=Me,this._requests=new Set,i!=null?this._bucket=w.makeFromBucketSpec(i,this._host):this._bucket=Y(this._host,this.app.options)}get host(){return this._host}set host(t){this._host=t,this._url!=null?this._bucket=w.makeFromBucketSpec(this._url,t):this._bucket=Y(t,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(t){X("time",0,Number.POSITIVE_INFINITY,t),this._maxUploadRetryTime=t}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(t){X("time",0,Number.POSITIVE_INFINITY,t),this._maxOperationRetryTime=t}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const t=this._authProvider.getImmediate({optional:!0});if(t){const s=await t.getToken();if(s!==null)return s.accessToken}return null}async _getAppCheckToken(){const t=this._appCheckProvider.getImmediate({optional:!0});return t?(await t.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(t=>t.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(t){return new R(this,t)}_makeRequest(t,s,r,i,a=!0){if(this._deleted)return new Je(ie());{const o=ct(t,this._appId,r,i,s,this._firebaseVersion,a);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(t,s){const[r,i]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(t,s,r,i).getPromise()}}const Z="@firebase/storage",J="0.13.2";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const he="storage";function Q(e){return e=H(e),It(e)}function ee(e,t){return e=H(e),At(e,t)}function te(e=fe(),t){e=H(e);const r=ge(e,he).getImmediate({identifier:t}),i=we("storage");return i&&Ut(r,...i),r}function Ut(e,t,s,r={}){Pt(e,t,s,r)}function Ct(e,{instanceIdentifier:t}){const s=e.getProvider("app").getImmediate(),r=e.getProvider("auth-internal"),i=e.getProvider("app-check-internal");return new B(s,r,i,t,Ne)}function Ft(){be(new ve(he,Ct,"PUBLIC").setMultipleInstances(!0)),K(Z,J,""),K(Z,J,"esm2017")}Ft();const St=()=>{const e=Array.from({length:30});return n.jsx("div",{className:"absolute inset-0 overflow-hidden",children:e.map((t,s)=>n.jsx(c.div,{className:"absolute w-1 h-1 bg-blue-400 rounded-full opacity-10",initial:{x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight},animate:{x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight},transition:{duration:Math.random()*20+10,repeat:1/0,repeatType:"reverse"}},s))})},Lt=()=>n.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"}),Mt=()=>n.jsx(c.div,{className:"absolute top-20 right-20 text-6xl text-blue-400/20",animate:{y:[0,-20,0],rotate:[0,5,-5,0]},transition:{duration:4,repeat:1/0,ease:"easeInOut"},children:n.jsx(T,{})});function zt(){const[e,t]=$.useState(!1),[s,r]=$.useState(null),i={"@context":"https://schema.org","@type":"SoftwareApplication",name:"VaultKeeper",applicationCategory:"SecurityApplication",operatingSystem:"Windows",downloadUrl:"https://vaultkeeper.com/downloads",softwareVersion:"1.0",fileSize:"50MB",logo:"https://vaultkeeper.com/vaultkeeper_logo.png",image:"https://vaultkeeper.com/vaultkeeper_logo.png",description:"Download VaultKeeper - Free and Pro versions available. Secure password manager with military-grade encryption.",offers:[{"@type":"Offer",price:"0",priceCurrency:"INR",name:"VaultKeeper Free",description:"Free version with basic features"},{"@type":"Offer",price:"850",priceCurrency:"INR",name:"VaultKeeper Pro",description:"Premium version with unlimited features"}]},a=async()=>{t(!0),r("free");try{const l=te(q),p=ee(l,"installers/VaultKeeperFree_Setup.exe"),g=await Q(p);window.open(g,"_blank")}catch{alert("Download failed. Please try again.")}t(!1),r(null)},o=async()=>{t(!0),r("pro");try{const l=te(q),p=ee(l,"installers/VaultKeeperPro_Setup.exe"),g=await Q(p);window.open(g,"_blank")}catch{alert("Download failed. Please try again.")}t(!1),r(null)},u=[{icon:z,text:"Store up to 10 passwords"},{icon:ke,text:"Store up to 5 documents"},{icon:F,text:"Basic encrypted storage"},{icon:D,text:"Simple clean interface"}],d=[{icon:G,text:"Unlimited passwords & documents"},{icon:je,text:"Advanced password generator"},{icon:L,text:"Password strength indicator"},{icon:Te,text:"6+ premium themes"},{icon:Ie,text:"Backup & restore functionality"},{icon:Ee,text:"Categories & advanced search"},{icon:Oe,text:"Username & notes fields"},{icon:De,text:"Priority support"}],h=[{icon:S,text:"Windows 10 or Windows 11"},{icon:D,text:"100 MB free disk space"},{icon:Ue,text:"2 GB RAM minimum"},{icon:Ce,text:"Internet for Pro activation"}];return n.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-x-hidden",children:[n.jsx(Fe,{title:"Download VaultKeeper - Free Password Manager for Windows",description:"Download VaultKeeper password manager for Windows. Free version available with 10 passwords. Pro version with unlimited passwords, premium themes, and advanced features for ₹850/6mo.",keywords:"download password manager, free password manager download, vaultkeeper download, windows password manager, secure password app download",canonicalUrl:"https://vaultkeeper.com/downloads",structuredData:i}),n.jsx(Lt,{}),n.jsx(St,{}),n.jsx(Mt,{}),n.jsx(c.section,{initial:{opacity:0,y:50},animate:{opacity:1,y:0},transition:{duration:.8},className:"relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28",children:n.jsxs("div",{className:"text-center space-y-8",children:[n.jsx(c.h1,{initial:{scale:.5,opacity:0},animate:{scale:1,opacity:1},transition:{delay:.2,type:"spring"},className:"text-6xl md:text-8xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",children:"DOWNLOAD"}),n.jsxs(c.p,{initial:{y:30,opacity:0},animate:{y:0,opacity:1},transition:{delay:.4},className:"text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto font-light",children:["Get ",n.jsx("span",{className:"text-cyan-400 font-bold",children:"VaultKeeper"})," and secure your digital life in minutes"]}),n.jsx(c.div,{initial:{y:30,opacity:0},animate:{y:0,opacity:1},transition:{delay:.6},className:"flex justify-center",children:n.jsx(c.div,{animate:{y:[0,-10,0]},transition:{duration:2,repeat:1/0},className:"text-4xl text-blue-400",children:n.jsx(Re,{})})})]})}),n.jsx(c.section,{initial:"hidden",whileInView:"visible",viewport:{once:!0,margin:"-100px"},className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20",children:n.jsxs("div",{className:"grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto",children:[n.jsxs(c.div,{initial:{x:-50,opacity:0},whileInView:{x:0,opacity:1},whileHover:{y:-10,scale:1.02},viewport:{once:!0},transition:{duration:.6},className:"group relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-10 hover:border-blue-400/50 transition-all duration-500",children:[n.jsxs("div",{className:"text-center mb-8",children:[n.jsx(c.div,{className:"w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300",whileHover:{rotate:360},children:n.jsx(T,{className:"text-3xl text-white"})}),n.jsx("h2",{className:"text-4xl font-black mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",children:"FREE VERSION"}),n.jsx("p",{className:"text-xl text-gray-300",children:"Perfect for getting started with basic security"})]}),n.jsx("div",{className:"space-y-4 mb-8",children:u.map((l,p)=>n.jsxs(c.div,{initial:{x:-20,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{delay:p*.1},className:"flex items-center text-gray-300 group-hover:text-gray-200 transition-colors",children:[n.jsx(l.icon,{className:"text-blue-400 mr-4 text-lg flex-shrink-0"}),n.jsx("span",{className:"text-lg",children:l.text})]},l.text))}),n.jsxs(c.div,{initial:{scale:.9,opacity:0},whileInView:{scale:1,opacity:1},viewport:{once:!0},className:"bg-gray-700/50 p-6 rounded-2xl mb-8 space-y-3",children:[n.jsxs("div",{className:"flex items-center text-gray-300",children:[n.jsx(S,{className:"text-blue-400 mr-3"}),n.jsx("span",{children:"Platform: Windows 10/11"})]}),n.jsxs("div",{className:"flex items-center text-gray-300",children:[n.jsx(D,{className:"text-green-400 mr-3"}),n.jsx("span",{children:"Size: ~30 MB (installer)"})]}),n.jsxs("div",{className:"flex items-center text-gray-300",children:[n.jsx(F,{className:"text-purple-400 mr-3"}),n.jsx("span",{children:"Professional installation wizard"})]})]}),n.jsxs(c.button,{onClick:a,disabled:e,whileHover:{scale:e?1:1.05},whileTap:{scale:.95},className:`w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 relative overflow-hidden group ${e&&s==="free"?"bg-gray-600 cursor-not-allowed":"bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600"}`,children:[n.jsx(W,{children:e&&s==="free"?n.jsxs(c.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"flex items-center justify-center gap-3",children:[n.jsx(c.div,{animate:{rotate:360},transition:{duration:1,repeat:1/0,ease:"linear"},children:n.jsx(T,{})}),"DOWNLOADING..."]}):n.jsxs(c.div,{initial:{opacity:0},animate:{opacity:1},className:"flex items-center justify-center gap-3",children:[n.jsx(T,{}),"DOWNLOAD FREE"]})}),n.jsx(c.div,{className:"absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100",transition:{duration:.3}})]})]}),n.jsxs(c.div,{initial:{x:50,opacity:0},whileInView:{x:0,opacity:1},whileHover:{y:-10,scale:1.02},viewport:{once:!0},transition:{duration:.6,type:"spring"},className:"group relative",children:[n.jsx(c.div,{className:"absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"}),n.jsx("div",{className:"relative bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 rounded-3xl p-1",children:n.jsxs("div",{className:"relative bg-gray-900 rounded-2xl p-10",children:[n.jsx(c.div,{initial:{scale:0},whileInView:{scale:1},viewport:{once:!0},transition:{delay:.3,type:"spring"},className:"absolute -top-4 left-1/2 transform -translate-x-1/2",children:n.jsxs("span",{className:"bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2",children:[n.jsx(G,{}),"RECOMMENDED"]})}),n.jsxs("div",{className:"text-center mb-8 pt-4",children:[n.jsx(c.div,{className:"w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl",whileHover:{rotate:360},children:n.jsx(L,{className:"text-3xl text-white"})}),n.jsx("h2",{className:"text-4xl font-black mb-4 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent",children:"PRO VERSION"}),n.jsx("p",{className:"text-xl text-gray-200",children:"Professional features for ultimate security"})]}),n.jsx("div",{className:"space-y-4 mb-8",children:d.map((l,p)=>n.jsxs(c.div,{initial:{x:20,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{delay:p*.1+.3},className:"flex items-center text-white",children:[n.jsx(l.icon,{className:"text-yellow-300 mr-4 text-lg flex-shrink-0"}),n.jsx("span",{className:"text-lg font-semibold",children:l.text})]},l.text))}),n.jsxs(c.div,{initial:{scale:.9,opacity:0},whileInView:{scale:1,opacity:1},viewport:{once:!0},className:"bg-gray-800/50 p-6 rounded-2xl mb-8 space-y-3 border border-yellow-500/20",children:[n.jsxs("div",{className:"flex items-center text-gray-200",children:[n.jsx(S,{className:"text-yellow-400 mr-3"}),n.jsx("span",{children:"Platform: Windows 10/11"})]}),n.jsxs("div",{className:"flex items-center text-gray-200",children:[n.jsx(D,{className:"text-green-400 mr-3"}),n.jsx("span",{children:"Size: ~35 MB (installer)"})]}),n.jsxs("div",{className:"flex items-center text-gray-200",children:[n.jsx(F,{className:"text-purple-400 mr-3"}),n.jsx("span",{children:"Professional installation wizard"})]}),n.jsxs("div",{className:"flex items-center text-gray-200",children:[n.jsx(z,{className:"text-red-400 mr-3"}),n.jsx("span",{children:"License key required"})]}),n.jsxs("div",{className:"flex items-center text-yellow-300 font-bold",children:[n.jsx(Ae,{className:"mr-3"}),n.jsx("span",{children:"₹850 for 6 months subscription"})]})]}),n.jsx(c.button,{onClick:o,disabled:e,whileHover:{scale:e?1:1.05},whileTap:{scale:.95},className:`w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 relative overflow-hidden group ${e&&s==="pro"?"bg-gray-600 cursor-not-allowed":"bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 text-gray-900"}`,children:n.jsx(W,{children:e&&s==="pro"?n.jsxs(c.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"flex items-center justify-center gap-3",children:[n.jsx(c.div,{animate:{rotate:360},transition:{duration:1,repeat:1/0,ease:"linear"},children:n.jsx(T,{})}),"DOWNLOADING PRO..."]}):n.jsxs(c.div,{initial:{opacity:0},animate:{opacity:1},className:"flex items-center justify-center gap-3",children:[n.jsx(L,{}),"DOWNLOAD PRO"]})})}),n.jsxs(c.p,{initial:{opacity:0},whileInView:{opacity:1},transition:{delay:.8},className:"text-center mt-4 text-yellow-200 text-sm",children:["Need a license? ",n.jsx(xe,{to:"/pricing",className:"underline font-bold hover:text-yellow-100 transition-colors",children:"Buy here"})]})]})})]})]})}),n.jsx(c.section,{initial:{opacity:0,y:50},whileInView:{opacity:1,y:0},viewport:{once:!0},className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20",children:n.jsxs(c.div,{whileHover:{scale:1.02},className:"bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-10",children:[n.jsx("h2",{className:"text-4xl font-black mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent text-center",children:"INSTALLATION GUIDE"}),n.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[n.jsx("div",{className:"space-y-6",children:[{step:"1",title:"Download",desc:"Click download button (gets installer)"},{step:"2",title:"Run Installer",desc:"Double-click VaultKeeper_Setup.exe"},{step:"3",title:"Follow Wizard",desc:"Choose location, shortcuts, etc."}].map((l,p)=>n.jsxs(c.div,{initial:{x:-30,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{delay:p*.2},className:"flex items-start gap-4",children:[n.jsx("div",{className:"w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0",children:l.step}),n.jsxs("div",{children:[n.jsx("h3",{className:"text-xl font-bold text-white mb-2",children:l.title}),n.jsx("p",{className:"text-gray-300",children:l.desc})]})]},l.step))}),n.jsx("div",{className:"space-y-6",children:[{step:"4",title:"Install",desc:"Click Install and wait for completion"},{step:"5",title:"Launch",desc:"App opens automatically or from Start Menu"},{step:"6",title:"Activate Pro",desc:"Enter license key when prompted"}].map((l,p)=>n.jsxs(c.div,{initial:{x:30,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{delay:p*.2+.3},className:"flex items-start gap-4",children:[n.jsx("div",{className:"w-10 h-10 bg-gradient-to-br from-green-500 to-cyan-500 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0",children:l.step}),n.jsxs("div",{children:[n.jsx("h3",{className:"text-xl font-bold text-white mb-2",children:l.title}),n.jsx("p",{className:"text-gray-300",children:l.desc})]})]},l.step))})]}),n.jsx(c.div,{initial:{scale:.9,opacity:0},whileInView:{scale:1,opacity:1},viewport:{once:!0},transition:{delay:.6},className:"mt-8 p-6 bg-yellow-600/20 border border-yellow-600/50 rounded-2xl",children:n.jsxs("div",{className:"flex items-start gap-4",children:[n.jsx(Pe,{className:"text-yellow-400 text-2xl flex-shrink-0 mt-1"}),n.jsxs("div",{children:[n.jsx("h4",{className:"text-lg font-bold text-yellow-300 mb-2",children:"Security Notice"}),n.jsx("p",{className:"text-yellow-200/80 text-sm",children:"Windows may show a warning because the app is not code-signed. This is normal for independent software. The app is completely safe and does not contain any malware. Your security is our top priority."})]})]})})]})}),n.jsx(c.section,{initial:{opacity:0,y:50},whileInView:{opacity:1,y:0},viewport:{once:!0},className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-32",children:n.jsxs(c.div,{whileHover:{scale:1.02},className:"bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-10",children:[n.jsx("h2",{className:"text-4xl font-black mb-8 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent text-center",children:"SYSTEM REQUIREMENTS"}),n.jsx("div",{className:"grid md:grid-cols-2 gap-6",children:h.map((l,p)=>n.jsxs(c.div,{initial:{y:20,opacity:0},whileInView:{y:0,opacity:1},viewport:{once:!0},transition:{delay:p*.1},className:"flex items-center gap-4 p-4 bg-gray-700/30 rounded-2xl hover:bg-gray-700/50 transition-colors",children:[n.jsx(l.icon,{className:"text-2xl text-green-400 flex-shrink-0"}),n.jsx("span",{className:"text-lg text-gray-200",children:l.text})]},l.text))})]})}),n.jsx(Se,{})]})}export{zt as default};
