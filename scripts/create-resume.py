"""Create the small, dependency-free sample PDF offered by the hero."""
from pathlib import Path

stream = b"""BT /F1 22 Tf 50 750 Td (Nahid Ahmed) Tj
0 -32 Td /F1 13 Tf (Full Stack Developer) Tj
0 -25 Td (Plymouth, United Kingdom) Tj
0 -40 Td /F1 11 Tf (Sample resume - replace with your own before publishing.) Tj
0 -25 Td (Skills: React, Next.js, Node.js, PostgreSQL, TypeScript) Tj
0 -25 Td (Experience: Full stack web development and accessible interfaces.) Tj ET"""
objects = [
    b'<< /Type /Catalog /Pages 2 0 R >>',
    b'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    b'<< /Length ' + str(len(stream)).encode() + b' >>\nstream\n' + stream + b'\nendstream',
]
output = b'%PDF-1.4\n'
offsets = []
for number, obj in enumerate(objects, 1):
    offsets.append(len(output))
    output += str(number).encode() + b' 0 obj\n' + obj + b'\nendobj\n'
start = len(output)
output += b'xref\n0 6\n0000000000 65535 f \n'
output += b''.join(f'{offset:010d} 00000 n \n'.encode() for offset in offsets)
output += b'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + str(start).encode() + b'\n%%EOF\n'
Path('public/nahid-resume.pdf').write_bytes(output)
