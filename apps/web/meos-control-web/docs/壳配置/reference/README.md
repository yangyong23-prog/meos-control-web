# reference/：字段级快照附录

> 版本 2026-10-30，来源 QA 环境实测/接口返回（TYXK、华润万象天地、居然之家等）。
> 文件名即覆盖范围：`Tab1-(n)` 对应 `alg` 的第 n 个 Tab；`Tab2/Tab3/Tab4/Tab7` 依次为 control / space / policy / eff。

**用途**：查某个 `code` 的单位、范围、默认值、`step`、`editAuth`、`tabObjectName`、示例 `objectId`。
**边界**：这是数据快照，不是契约，默认值与实例数随项目/环境变化；**分组归属和页面结构以 `../02` 为准**，取值以接口返回为准。

## 已核实的过期点

| 位置 | 本目录写法 | 实际 |
|------|-----------|------|
| `Tab1-(3)` 供回水温差/压差 | `group_alg_coldhot_temp_press_diff_cool` | `group_alg_temp_press_diff`（前者属 Tab4） |
| `Tab1-(3)` 控制组频率约束 | 未写 group | `group_alg_accc_freq`（ACAC 是 `group_alg_acac_freq`） |
| `Tab2` 控制逻辑 | 2 个主 Tab、ACAI 为 `group_control_cold_hot_all` | 3 个主 Tab；ACAI 为 `group_control_air_cold_hot`（旧名仅别名兼容） |
| `Tab1-(1)(2)` | 算法条件与空间品质同一份 | 前端是两个一级 Tab |

完整差异见 `../04-交接核对清单.md` 第 1 节。

## 更新方式

整目录替换（勿逐份手改），改本文件版本日期；出现新 group/code 时同步 `../02` 与 `constants/constant.js` 白名单。
