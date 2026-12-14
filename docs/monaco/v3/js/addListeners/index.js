
const startFunc = (editorInstances) => {
    const renderButton = document.getElementById("renderButtonId");

    renderButton.addEventListener("click", () => {
        const select = document.getElementById("mainKeySelect");
        const specJson = JSON.parse(editorInstances?.definitions?.value);

        window.ks.jsonToDom.appendToDom({
            jsonSpec: specJson[select.value], targetHtmlId: "resultHtmlId",
            appendPosition: "replace"
        })
        // console.log("aaaaaaaa : ", specJson, specJson[select.value]);

    });
};

export default startFunc;
