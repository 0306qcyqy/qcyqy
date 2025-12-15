// 桃花飘落动画
class PeachBlossom {
    constructor() {
        this.container = document.getElementById('peachBlossom');
        this.count = 50; // 桃花数量
        this.createBlossoms();
    }
    createBlossoms() {
        for (let i = 0; i < this.count; i++) {
            const blossom = document.createElement('div');
            // 随机样式
            const size = Math.random() * 10 + 5;
            const left = Math.random() * 100;
            const delay = Math.random() * 20;
            const duration = Math.random() * 20 + 10;
            const opacity = Math.random() * 0.8 + 0.2;
            blossom.style.cssText = `
                position: absolute;
                top: -${size}px;
                left: ${left}%;
                width: ${size}px;
                height: ${size}px;
                background: pink;
                border-radius: 50% 0;
                opacity: ${opacity};
                transform: rotate(${Math.random() * 360}deg);
                pointer-events: none;
                animation: fall ${duration}s linear infinite ${delay}s;
            `;
            // 花瓣动画关键帧
            const style = document.createElement('style');
            style.innerHTML = `
                @keyframes fall {
                    0% {
                        transform: translate(0, 0) rotate(${Math.random() * 360}deg);
                    }
                    100% {
                        transform: translate(${Math.random() * 50 - 25}px, 100vh) rotate(${Math.random() * 720}deg);
                    }
                }
            `;
            document.head.appendChild(style);
            this.container.appendChild(blossom);
        }
    }
}
// 页面加载后创建桃花动画
window.addEventListener('load', () => {
    new PeachBlossom();
    // 表单提交事件
    const form = document.getElementById('messageForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('留言提交成功！感谢你的留言~');
        form.reset();
    });
});

