// Preserve the selected service and inquiry type when changing languages.
if(location.pathname.endsWith("/request.html")||location.pathname.endsWith("request.html")){for(const link of document.querySelectorAll("[data-lang-switch]")){const url=new URL(link.href);url.search=location.search;link.href=url.href;}}
