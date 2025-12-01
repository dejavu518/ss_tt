"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      weekDays: ["日", "一", "二", "三", "四", "五", "六"]
    };
  },
  methods: {}
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.weekDays, (day, k0, i0) => {
      return {
        a: common_vendor.t(day),
        b: day
      };
    }),
    b: common_vendor.f(3, (n, k0, i0) => {
      return {
        a: "e" + n
      };
    }),
    c: common_vendor.f(30, (n, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(n),
        b: [5, 15, 22].includes(n)
      }, [5, 15, 22].includes(n) ? {} : {}, {
        c: n,
        d: n === 15 ? 1 : ""
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/health/reminders.js.map
