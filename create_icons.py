#!/usr/bin/env python3
"""
Simple script to create placeholder PNG icons for Chrome extension
Creates basic colored squares as placeholders
"""

try:
    from PIL import Image, ImageDraw, ImageFont
    import os
    
    def create_icon(size, filename, color='#667eea', text='💧'):
        # Create image with background color
        img = Image.new('RGB', (size, size), color)
        
        # Try to add emoji text
        draw = ImageDraw.Draw(img)
        try:
            # Try to use a font that supports emoji
            font_size = size // 2
            font = ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf', font_size)
            draw.text((size//4, size//4), text, font=font, fill='white')
        except:
            # Fallback to simple text
            draw.text((size//4, size//4), 'H', fill='white')
        
        # Save the image
        img.save(filename)
        print(f"Created {filename}")
    
    # Create icons
    sizes = [(16, 'icon-16.png'), (32, 'icon-32.png'), (48, 'icon-48.png'), (128, 'icon-128.png')]
    
    for size, filename in sizes:
        create_icon(size, filename)
    
    print("All icons created successfully!")
    
except ImportError:
    print("PIL (Pillow) not available. Creating simple text files as placeholders.")
    # Create empty files as placeholders
    sizes = ['icon-16.png', 'icon-32.png', 'icon-48.png', 'icon-128.png']
    for filename in sizes:
        with open(filename, 'wb') as f:
            # Create minimal PNG file structure (8x8 transparent PNG)
            f.write(b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x08\x00\x00\x00\x08\x08\x02\x00\x00\x00K\xb5\xa5}\x00\x00\x00\x16IDATx\x9cc\xf8\x0f\x00\x00\x00\x00\x01\x00\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00IEND\xaeB`\x82')
        print(f"Created placeholder {filename}")
