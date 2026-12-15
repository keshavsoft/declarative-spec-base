const startFunc = (editorInstances) => {
    const showSpecButton = document.getElementById("renderButtonId");

    showSpecButton.addEventListener("click", () => {
        const editorJson = editorInstances.selectedSpecEditor.getValue();

        const channel = new BroadcastChannel("raka-poka");

        channel.postMessage({
            type: "render",
            json: JSON.parse(editorJson)
        });

        const pokaUrl = new URL("../poka/", window.location.href);
        window.open(pokaUrl.href, "_blank");
        console.log("editorJson : ", editorJson);
    });
};

export default startFunc;