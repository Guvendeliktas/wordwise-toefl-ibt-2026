from pathlib import Path
from huggingface_hub import snapshot_download
root = Path(__file__).resolve().parent
snapshot_download('Systran/faster-whisper-small.en', local_dir=root/'runtime'/'models'/'small.en',
    allow_patterns=['config.json', 'model.bin', 'tokenizer.json', 'vocabulary.txt', 'preprocessor_config.json'])
print('Yerel İngilizce ses modeli hazır.')
