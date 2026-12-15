const startFunc = () => {
    try {
        const channel = new BroadcastChannel("raka-poka");

        channel.addEventListener("message", ({ data }) => {
            if (data?.type !== "render") return;

            window.ks.jsonToDom.appendToDom({
                jsonSpec: data.json,
                targetHtmlId: "dom-render-container",
                appendPosition: "replace"
            });
        });
    } catch (error) {
        console.error(error);
    };
};

startFunc();