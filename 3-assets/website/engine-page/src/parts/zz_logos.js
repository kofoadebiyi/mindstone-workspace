/* swap drawn tool icons for the real marks */
['cl','gp','co','rb'].forEach(k=>{ZM_TOOL[k]=TOOL_SVG[k]});
Object.assign(ARCH_GL,{Claude:TOOL_SVG.cl,ChatGPT:TOOL_SVG.gp,Copilot:TOOL_SVG.co,Rebel:TOOL_SVG.rb});
