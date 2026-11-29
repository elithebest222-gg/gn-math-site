(()=>{importScripts("controller/controller.sw.js");self.addEventListener("fetch",r=>{$scramjetController.shouldRoute(r)&&r.respondWith($scramjetController.route(r))});})();
//# sourceMappingURL=sw.js.map
