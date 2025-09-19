import os
import unicodedata

def fix_filename(name):
    import unicodedata
    name = unicodedata.normalize('NFC', name)
    # Ersätt olika kombinationer av 'a' + accent med 'ä'
    name = name.replace('aÌ', 'ä').replace('AÌ', 'Ä')
    name = name.replace('a08', 'ä').replace('A08', 'Ä')
    # Vanliga felkodningar för svenska bokstäver
    name = name.replace("Ã¥", "å")
    name = name.replace("Ã¤", "ä")
    name = name.replace("Ã¶", "ö")
    name = name.replace("Ã", "Ö")
    name = name.replace("Ã", "Å")
    name = name.replace("Ã", "Ä")
    name = name.replace("Ã", "É")
    name = name.replace("Ã", "È")
    name = name.replace("Ã©", "é")
    name = name.replace("Ãº", "ú")
    name = name.replace("Ã³", "ó")
    name = name.replace("Ã", "Ø")
    name = name.replace("Ã¸", "ø")
    name = name.replace("Ã", "Ú")
    name = name.replace("Ã", "Á")
    name = name.replace("Ã", "Í")
    name = name.replace("Ã", "Ó")
    name = name.replace("Ã", "Ü")
    name = name.replace("Ã¼", "ü")
    name = name.replace("Ã", "ß")
    name = name.replace("Ì", "ä")
    return name

folder = "uploads"
latest_file = None
latest_mtime = 0
for fname in os.listdir(folder):
    path = os.path.join(folder, fname)
    mtime = os.path.getmtime(path)
    if mtime > latest_mtime:
        latest_mtime = mtime
        latest_file = fname
    new_name = fix_filename(fname)
    if new_name != fname:
        os.rename(path, os.path.join(folder, new_name))
        print(f"Renamed: {fname} -> {new_name}")
        if mtime == latest_mtime:
            latest_file = new_name

# Skriv ut det senaste filnamnet (efter eventuell fix)
if latest_file:
    print(f"LATEST_FILENAME:{latest_file}")