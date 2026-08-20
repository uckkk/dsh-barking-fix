import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "吠叫纠正";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "barking_fix",
    description: "吠叫纠正：按参数返回明确建议。",
    parameters: {"cause":{"type":"string","description":"原因：门外动静/无聊/分离焦虑/领地吠叫，默认门外动静"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const cause = a.cause || "门外动静";
  const t = { "门外动静": "训练'安静'口令+门铃脱敏", "无聊": "增加运动/玩具（累了的狗不叫）", "分离焦虑": "按分离焦虑方案", "领地吠叫": "社会化+视线管理" }[cause] || "找出原因先";
  return { output: { cause, method: t, note: "吠叫纠正：先找原因（无聊/警戒/焦虑），物理制止（喷水/震项圈）不如行为管理。运动量够了叫得少。" } };
})(args),
  }));
}

export { apply, inject, name };
