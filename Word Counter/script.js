const textArea = document.getElementById('text-area');
const charCount = document.getElementById('char-count');
const wordCount = document.getElementById('word-count');
const lineCount = document.getElementById('line-count');
const sentenceCount = document.getElementById('sentence-count');
const paragraphCount = document.getElementById('paragraph-count');

textArea.addEventListener('input', () => {
    const text = textArea.value;
    charCount.textContent = text.length;

    const words = text.trim().split(/\s+/).filter(word => word.length > 0)
    wordCount.textContent = text.trim() === '' ? 0 : words.length;

    const sentences = text.split(/[.?!]+/).filter(sentence => sentence.trim().length > 0);
    sentenceCount.textContent = sentences.length;

    const paragraphs = text.split(/\n\s*\n/).filter(para => para.trim().length > 0)
    paragraphCount.textContent = paragraphs.length;

    const lines = text.split(/\n/)
    lineCount.textContent = lines.length;
})