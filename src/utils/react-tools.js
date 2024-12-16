

function moveElementRight(moveElementId, waitForElementId, 
    topPixelsChange, leftPixelsChange) {
    if (document.querySelector(waitForElementId) != null) {
        const waitForElementRect = document.querySelector(waitForElementId)
            .getBoundingClientRect();
        const moveElement = document.querySelector(moveElementId);
        moveElement.style.top = (waitForElementRect.top + topPixelsChange) + "px";
        moveElement.style.left = (waitForElementRect.right + leftPixelsChange) + "px";
    }
}

export default moveElementRight;
