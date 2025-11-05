import os
import tkinter as tk
from tkinter import filedialog, messagebox

def combine_project_files(src_directory, output_file):
    """
    Рекурсивно обходит директорию, собирает содержимое файлов в один
    текстовый файл, исключая библиотеки и ненужные файлы.
    """

    ignored_dirs = {
        'node_modules', 'venv', '.git', '.idea', '.vscode',
        '__pycache__', 'dist', 'build', 'coverage', 'docs', 'site-packages',
    }
    ignored_extensions = {
        '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico',
        '.woff', '.woff2', '.ttf', '.eot', '.pyc', '.pyo',
        '.o', '.a', '.so', '.lib', '.dll', '.zip', '.tar', '.gz',
        '.rar', '.lock', '.log', '.mp3', '.mp4', '.avi', '.mov'
    }
    ignored_files = {
        'package-lock.json', 'yarn.lock', '.DS_Store'
    }

    try:
        with open(output_file, 'w', encoding='utf-8') as outfile:
            for root, dirs, files in os.walk(src_directory, topdown=True):
                dirs[:] = [d for d in dirs if d not in ignored_dirs]

                for filename in files:
                    if filename in ignored_files:
                        continue
                    
                    file_ext = os.path.splitext(filename)[1].lower()
                    if file_ext in ignored_extensions:
                        continue

                    file_path = os.path.join(root, filename)

                    try:
                        with open(file_path, 'r', encoding='utf-8', errors='ignore') as infile:
                            content = infile.read()
                            outfile.write(f"\n{'='*40}\n")
                            outfile.write(f"// Файл: {file_path}\n")
                            outfile.write(f"{'='*40}\n\n")
                            outfile.write(content)
                    except Exception as e:
                        print(f"Не удалось прочитать файл {file_path}: {e}")
        return True, None
    except Exception as e:
        return False, str(e)

def main():
    # Создаем главное окно Tkinter и сразу его скрываем
    root = tk.Tk()
    root.withdraw()

    # 1. Запрашиваем исходную директорию
    messagebox.showinfo("Шаг 1 из 2", "Пожалуйста, выберите папку с исходным кодом вашего проекта.")
    source_dir = filedialog.askdirectory(title="Выберите папку проекта")
    
    if not source_dir:
        messagebox.showwarning("Отмена", "Операция отменена. Папка проекта не выбрана.")
        return

    # 2. Запрашиваем, куда сохранить итоговый файл
    messagebox.showinfo("Шаг 2 из 2", "Теперь выберите, куда сохранить итоговый текстовый файл.")
    output_path = filedialog.asksaveasfilename(
        title="Сохранить объединенный файл как...",
        defaultextension=".txt",
        filetypes=[("Text files", "*.txt"), ("All files", "*.*")]
    )

    if not output_path:
        messagebox.showwarning("Отмена", "Операция отменена. Файл для сохранения не выбран.")
        return
        
    # 3. Запускаем основную функцию и показываем результат
    success, error_message = combine_project_files(source_dir, output_path)

    if success:
        messagebox.showinfo("Готово!", f"Все файлы успешно объединены в:\n{output_path}")
    else:
        messagebox.showerror("Ошибка", f"Произошла ошибка при обработке файлов:\n{error_message}")


if __name__ == "__main__":
    main()
    