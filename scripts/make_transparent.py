import os
import subprocess

def process_file(filename, w, h):
    src_path = f"public/assets/aistudio/{filename}"
    raw_in = f"/tmp/{filename}_raw_in.rgba"
    raw_out = f"/tmp/{filename}_raw_out.rgba"
    
    # 1. Convert to raw RGBA
    subprocess.run(["convert", src_path, "-depth", "8", f"rgba:{raw_in}"], check=True)
    with open(raw_in, "rb") as f:
        data = bytearray(f.read())
        
    visited = [False] * (w * h)
    queue = []
    
    def is_white_or_alpha0(x, y):
        idx = (y * w + x) * 4
        # Existing alpha 0 or white background (R>=240, G>=240, B>=240)
        if data[idx + 3] == 0:
            return True
        return data[idx] >= 240 and data[idx + 1] >= 240 and data[idx + 2] >= 240
    
    # Start seeds from outer boundary (all 4 corners and edges)
    # Avoid bottom center if it might touch shirt for bust portraits
    seeds = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (1, 1), (w - 2, 1)]
    for x in range(w):
        if is_white_or_alpha0(x, 0) and not visited[0 * w + x]:
            visited[0 * w + x] = True
            queue.append((x, 0))
    for y in range(h):
        if is_white_or_alpha0(0, y) and not visited[y * w + 0]:
            visited[y * w + 0] = True
            queue.append((0, y))
        if is_white_or_alpha0(w - 1, y) and not visited[y * w + (w - 1)]:
            visited[y * w + (w - 1)] = True
            queue.append((w - 1, y))
            
    # For full body sprites (image_0a4f413e and image_db9e0c6a), bottom edge is also background
    if filename in ["image_0a4f413e.png", "image_db9e0c6a.png"]:
        for x in range(w):
            if is_white_or_alpha0(x, h - 1) and not visited[(h - 1) * w + x]:
                visited[(h - 1) * w + x] = True
                queue.append((x, h - 1))
                
    head = 0
    while head < len(queue):
        cx, cy = queue[head]
        head += 1
        
        # Turn into 100% transparent pixel
        idx = (cy * w + cx) * 4
        data[idx] = 0
        data[idx + 1] = 0
        data[idx + 2] = 0
        data[idx + 3] = 0
        
        for nx, ny in [(cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)]:
            if 0 <= nx < w and 0 <= ny < h:
                nidx = ny * w + nx
                if not visited[nidx] and is_white_or_alpha0(nx, ny):
                    visited[nidx] = True
                    queue.append((nx, ny))
                    
    with open(raw_out, "wb") as f:
        f.write(data)
        
    # Convert back to PNG with alpha channel
    subprocess.run(["convert", "-size", f"{w}x{h}", "-depth", "8", f"rgba:{raw_out}", f"public/assets/aistudio/{filename}"], check=True)
    
    # Also copy to dist if dist exists
    if os.path.exists("dist/assets/aistudio"):
        subprocess.run(["cp", f"public/assets/aistudio/{filename}", f"dist/assets/aistudio/{filename}"], check=True)
        
    # Also copy to src/assets/images
    subprocess.run(["cp", f"public/assets/aistudio/{filename}", f"src/assets/images/{filename}"], check=True)
    
    print(f"Successfully removed white background from {filename}! (Cleared {len(queue)} background pixels)")

os.makedirs("src/assets/images", exist_ok=True)
process_file("image_ce3441f9.png", 534, 534)
process_file("image_0a4f413e.png", 424, 565)
process_file("image_db9e0c6a.png", 408, 543)
process_file("image_a499970f.png", 604, 665)
process_file("image_b9f2b51b.png", 720, 792)
print("All images processed successfully!")
