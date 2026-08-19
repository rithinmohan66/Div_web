import os
import re

dirs = ['src', 'Components']
for d in dirs:
    if not os.path.exists(d):
        continue
    for root, _, files in os.walk(d):
        for file in files:
            if file.endswith('.jsx'):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Replace absolute strings
                new_content = re.sub(r'([\'"\`])/((?:images|pdf|videos|font|data|fonts|icons|the_team|tweets|upload_document|watermark)/)', r'\1./\2', content)
                
                if new_content != content:
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Updated {path}")
