import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import specBase from 'https://keshavsoft.github.io/declarative-spec-base/json/v3/spec.json' with {type: 'json'};

const showMainKeys = (inDefinitions) => {
    const definitions = JSON.parse(inDefinitions);

    const keys = Object.keys(definitions);

    window.ks.jsonRenderers.build.simple.render({
        type: "selectOptionsOnly", raka: keys,
        targetHtmlId: "mainKeySelect"
    });
};

const start = async () => {
    try {
        const editorInstances = await editors(specBase);

        showMainKeys(editorInstances?.definitions?.value);

        addListeners(specBase, editorInstances);
    } catch (error) {
        const statusElement = document.getElementById('status');
        if (statusElement) {
            statusElement.textContent = `Unable to initialize Monaco: ${error.message}`;
        }
        console.error(error);
    };
};

start();