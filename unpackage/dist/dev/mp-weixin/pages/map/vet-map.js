"use strict";
const common_assets = require("../../common/assets.js");
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      latitude: 39.909,
      longitude: 116.397,
      markers: [
        {
          id: 1,
          latitude: 39.909,
          longitude: 116.397,
          title: "爱心宠物医院",
          iconPath: "/static/marker.png",
          // Assuming a default marker or need to add one
          width: 30,
          height: 30
        },
        {
          id: 2,
          latitude: 39.915,
          longitude: 116.404,
          title: "瑞鹏宠物医疗中心",
          width: 30,
          height: 30
        }
      ]
    };
  },
  methods: {}
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.latitude,
    b: $data.longitude,
    c: $data.markers,
    d: common_assets._imports_0$1,
    e: common_assets._imports_1,
    f: common_assets._imports_2
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/map/vet-map.js.map
