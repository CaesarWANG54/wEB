module.exports = function handler(request, response) {
  response.status(200).json({
    meta: {
      productName: "爪栈",
      tagline: "给中文开发者的开源代码托管平台",
      deployment: "vercel-preview"
    },
    status: "ok"
  });
};
