#!/bin/bash
mkdir -p public
cp "/home/janak/.gemini/antigravity/brain/64d72fa2-f6e9-4240-a468-454667d295dd/sketchy_cake_1778262569230.png" public/cake.png
cp "/home/janak/.gemini/antigravity/brain/64d72fa2-f6e9-4240-a468-454667d295dd/sketchy_bouquet_1778262584258.png" public/bouquet.png
cp "/home/janak/.gemini/antigravity/brain/64d72fa2-f6e9-4240-a468-454667d295dd/sketchy_heart_1778262598980.png" public/heart.png
cp "/home/janak/.gemini/antigravity/brain/64d72fa2-f6e9-4240-a468-454667d295dd/sketchy_teddies_1778262612515.png" public/teddies.png

# Download background track
curl -L "https://cdn.pixabay.com/download/audio/2022/03/15/audio_2c41c6204b.mp3?filename=happy-birthday-113974.mp3" -o public/bgm.mp3

npm install
npm run dev
