// 管道流动条件配置支持的图纸分类。新增适用图纸时只需在此追加 code。
export const PIPELINE_FLOW_SUPPORTED_GRAPH_CODES = new Set([
    'ACCI',
    'ACAC',
    'ACCCC',
    'ACSCC',
    'ACCST',
    'ACOTC',
    'ACAH',
    'ACAI'
]);

export const supportsPipelineFlowConfiguration = graphCode => {
    return PIPELINE_FLOW_SUPPORTED_GRAPH_CODES.has(
        String(graphCode || '')
            .trim()
            .toUpperCase()
    );
};
