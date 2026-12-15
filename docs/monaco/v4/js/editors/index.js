import leftEditor from './left/index.js';

const startFunc = async (specBase) => {
    const [definitions, columns] = await Promise.all([
        leftEditor(specBase),
    ]);

    return { definitions, columns };
};

export default startFunc;
