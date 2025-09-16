document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const promptInput = document.getElementById('prompt-input');
    const generateBtn = document.getElementById('generate-btn');
    const imageContainer = document.getElementById('image-container');
    const modelContainer = document.getElementById('model-container');

    generateBtn.addEventListener('click', () => {
        const prompt = promptInput.value;
        console.log('Generation process started with prompt:', prompt);





        imageContainer.innerHTML = `
            <div class="text-center text-gray-500">
                <i data-lucide="loader-2" class="w-10 h-10 mx-auto animate-spin"></i>
                <p class="mt-2 text-sm">Генерация 2D-изображения...</p>
            </div>`;
        modelContainer.innerHTML = `
            <div class="text-center text-gray-500">
                <i data-lucide="box" class="w-10 h-10 mx-auto"></i>
                <p class="mt-2 text-sm">Ожидание 2D-изображения...</p>
            </div>`;
        lucide.createIcons();





    });
});
