document.addEventListener('DOMContentLoaded', () => {
    const colors = ['red', 'yellow', 'blue', 'green'];
    const gameButtonsContainer = document.getElementById('game-buttons');
    const nextStageButton = document.getElementById('next-stage-button');
    const stageBoxes = document.querySelectorAll('.stage-box');
    const roundList = document.getElementById('round-list');

    // 遊戲狀態變數
    let currentStageIndex = 0;

    // 定義「新回合」的邏輯
    function startNewRound() {
        // 恢復所有數字按鈕
        document.querySelectorAll('.game-button').forEach(button => {
            button.classList.remove('transparent-bg');
        });

        // 推進回合數的勾號標記
        const currentCompleted = document.querySelector('#round-list li.completed');
        if (currentCompleted) {
            const currentRound = parseInt(currentCompleted.dataset.round);
            const nextRound = currentRound + 1;

            if (nextRound <= 10) {
                currentCompleted.classList.remove('completed');
                document.querySelector(`#round-list li[data-round="${nextRound}"]`).classList.add('completed');
            } else {
                console.log('遊戲結束，所有回合已完成。');
            }
        } else {
            document.querySelector('#round-list li[data-round="1"]').classList.add('completed');
        }

        // --- 修正與優化從這裡開始 ---
        // 確保所有階段的亮燈狀態都關閉
        stageBoxes.forEach(box => box.classList.remove('active'));
        
        // 重置階段索引並點亮第一個階段
        currentStageIndex = 0;
        stageBoxes[currentStageIndex].classList.add('active');
        // --- 修正與優化在這裡結束 ---

        console.log('新回合開始，所有數字已恢復。回合數已推進。');
    }

    // 生成四種顏色的 1-20 按鈕
    colors.forEach(color => {
        const colorGroup = document.createElement('div');
        colorGroup.className = 'color-group';

        for (let i = 1; i <= 20; i++) {
            const button = document.createElement('button');
            button.className = `game-button ${color}`;
            button.textContent = i;
            button.dataset.number = i;

            button.addEventListener('click', () => {
                button.classList.toggle('transparent-bg');
            });

            colorGroup.appendChild(button);
        }
        gameButtonsContainer.appendChild(colorGroup);
    });

    // 生成回合數 1-10
    for (let i = 1; i <= 10; i++) {
        const li = document.createElement('li');
        li.textContent = i;
        li.dataset.round = i;
        li.addEventListener('click', () => {
            document.querySelectorAll('#round-list li').forEach(item => {
                item.classList.remove('completed');
            });
            li.classList.add('completed');
        });
        roundList.appendChild(li);
    }
    
    // 網頁初始載入時，點亮第一個回合並將「補償金」設為活動狀態
    document.querySelector('#round-list li[data-round="1"]').classList.add('completed');
    stageBoxes[currentStageIndex].classList.add('active');

    // 下個階段按鈕邏輯
    nextStageButton.addEventListener('click', () => {
        // 移除當前階段的活動狀態
        stageBoxes[currentStageIndex].classList.remove('active');

        // 前進到下一個階段
        currentStageIndex++;

        // 檢查是否已完成所有階段
        if (currentStageIndex >= stageBoxes.length) {
            startNewRound(); // 結束一輪，自動呼叫新回合
        } else {
            // 啟用下一個階段的活動狀態
            stageBoxes[currentStageIndex].classList.add('active');
        }
    });
});