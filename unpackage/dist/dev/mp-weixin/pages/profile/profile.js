"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      currentTab: 1
      // Default to Health Records as per prompt emphasis
    };
  },
  methods: {}
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_assets._imports_0,
    b: $data.currentTab === 0 ? 1 : "",
    c: common_vendor.o(($event) => $data.currentTab = 0),
    d: $data.currentTab === 1 ? 1 : "",
    e: common_vendor.o(($event) => $data.currentTab = 1),
    f: $data.currentTab === 2 ? 1 : "",
    g: common_vendor.o(($event) => $data.currentTab = 2),
    h: $data.currentTab === 1
  }, $data.currentTab === 1 ? {} : {}, {
    i: $data.currentTab === 0
  }, $data.currentTab === 0 ? {} : {}, {
    j: $data.currentTab === 2
  }, $data.currentTab === 2 ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/profile.js.map
