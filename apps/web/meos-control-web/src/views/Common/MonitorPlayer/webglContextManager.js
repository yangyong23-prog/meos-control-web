/**
 * 播放器 WebGL context 登记 / 释放
 *
 * 背景：h5player 用 WebGL 渲染解码帧（h5player.min.js 的 SuperRender.initContextGL），
 * 但 monitor-video 销毁时只调 JS_Stop，既不调 h5player 的 JS_Destroy，SR_Destroy 里也只
 * deleteProgram/deleteBuffer/deleteTexture，从不调用 WEBGL_lose_context，context 只能等 GC。
 * 连续开关播放器会累积 context，触发 Chrome「Too many active WebGL contexts. Oldest context
 * will be lost.」，被丢弃的正好是页面最早创建的 three.js 场景 context（3D 模型全消失）。
 *
 * 注意：canvas.getContext('webgl') 对“还没有 context”的 canvas 是“新建”语义。h5player 每个实例
 * 会建 iMaxSplit² 个 canvas（默认 4x4 = 16 个），其中只有正在播放的窗口才有 context。
 * 因此绝不能反过来遍历容器里的 canvas 去取 context，只能在 context 创建时登记。
 */

// 播放器容器标记：只有带该属性的容器内创建的 WebGL context 才会被登记/释放
const SCOPE_ATTRIBUTE = 'data-webgl-scope';

// 已登记的播放器 context：[{ gl, canvas }]
const tracked = [];

let installed = false;

const isWebGLType = type => typeof type === 'string' && type.indexOf('webgl') === 0;

const loseContext = gl => {
    try {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
    } catch (error) {
        console.warn('[webgl] 释放 context 失败：', error);
    }
};

/** 包装 getContext，登记播放器作用域内的 WebGL context（3D 场景不在作用域内，不会被登记） */
export const installWebGLContextTracker = () => {
    if (installed || typeof HTMLCanvasElement === 'undefined') return;
    installed = true;

    const originGetContext = HTMLCanvasElement.prototype.getContext;

    HTMLCanvasElement.prototype.getContext = function getContext(type, ...args) {
        const context = originGetContext.call(this, type, ...args);

        if (context && isWebGLType(type) && this.closest?.(`[${SCOPE_ATTRIBUTE}]`) && !tracked.some(item => item.gl === context)) {
            tracked.push({ gl: context, canvas: this });
        }

        return context;
    };
};

/**
 * 释放播放器 WebGL context
 * @param {Element} [scope] 播放器作用域根节点；同时会顺带释放已从 DOM 移除的播放器 canvas
 * @returns {number} 本次释放的 context 数量
 */
export const releaseWebGLContexts = scope => {
    let released = 0;

    for (let i = tracked.length - 1; i >= 0; i--) {
        const { gl, canvas } = tracked[i];
        const inScope = scope ? scope.contains(canvas) : false;
        // 不在本次作用域内、且仍挂在页面上的，说明还在播放，不能动
        if (!inScope && canvas.isConnected) continue;

        tracked.splice(i, 1);
        released += 1;
        loseContext(gl);
    }

    return released;
};

// 模块导入即安装（幂等），需早于任何视频播放
installWebGLContextTracker();
