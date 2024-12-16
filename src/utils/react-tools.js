

function moveElementRight(moveElementId, waitForElementId, top, left) {
    return function () {
        // After waitForElement is rendered, 
        // move moveElement to the right of waitForElement.
        const move = new MutationObserver((records) => {
            records.forEach((record) => {
                if (!document.querySelector(waitForElementId)) {
                    return;
                }
                const waitForElementRect = document.querySelector(waitForElementId)
                    .getBoundingClientRect();
                const moveElement = document.querySelector(moveElementId);
                moveElement.style.top = (waitForElementRect.top + top) + "px";
                moveElement.style.left = (waitForElementRect.right + left) + "px";
                moveElement.style.removeProperty("visibility");
            });
        });
        move.observe(document.querySelector("#react-root"), 
            { childList: true, subtree: true });
    }
}

export default moveElementRight;
