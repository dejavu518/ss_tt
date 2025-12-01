"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {};
  },
  methods: {
    navTo(url) {
      common_vendor.index.navigateTo({
        url
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.o(($event) => $options.navTo("/pages/health/reminders")),
    c: common_vendor.o(($event) => $options.navTo("/pages/diary/add")),
    d: common_vendor.o(($event) => $options.navTo("/pages/health/reminders")),
    e: common_vendor.o(($event) => $options.navTo("/pages/map/vet-map")),
    f: common_vendor.f(["S", "M", "T", "W", "T", "F", "S"], (d, k0, i0) => {
      return {
        a: common_vendor.t(d),
        b: d
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
