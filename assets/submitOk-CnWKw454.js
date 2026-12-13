function i(e){if(!e)return!1;const r=Number(e.code);if(r===200)return!0;if(Number.isFinite(r)&&r!==0)return!1;const t=String(e.msg||"");return t==="成功"||t.endsWith("成功")}export{i};
