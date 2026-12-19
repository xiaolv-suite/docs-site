from PIL import Image, ImageFilter
base = r"C:\Users\Admin\.towery\agents\ag_1k9joov66vb84r3575m1z\site-reference-tmp"
out  = base + r"\_review_out"
d = Image.open(base + r"\shots-compass\page-1440x900.png")
m = Image.open(base + r"\shots-compass\page-390x844.png")
# 3s thumbnails
d.resize((480, 300), Image.LANCZOS).save(out + r"\d480.png")
m.resize((180, 389), Image.LANCZOS).save(out + r"\m180.png")
# masked-text (blur) versions
d.resize((480, 300), Image.LANCZOS).filter(ImageFilter.GaussianBlur(5)).save(out + r"\d480-blur.png")
m.resize((180, 389), Image.LANCZOS).filter(ImageFilter.GaussianBlur(3)).save(out + r"\m180-blur.png")
# hub zoom (needle vs label)
d.crop((330, 390, 680, 540)).resize((1050, 450), Image.LANCZOS).save(out + r"\d-hub.png")
# mobile dial zoom (label legibility)
m.crop((15, 150, 375, 480)).resize((1080, 990), Image.LANCZOS).save(out + r"\m-dial.png")
print("done")
