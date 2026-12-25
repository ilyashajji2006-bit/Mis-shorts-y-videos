import sherpa_onnx,soundfile as sf,json
d='asr/sherpa-onnx-whisper-small/small-'
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',language='es',num_threads=2)
a,sr=sf.read('/tmp/f.wav',dtype='float32')
for l in json.load(open('tl.json'))['lines']:
    s=r.create_stream();s.accept_waveform(sr,a[int(max(0,l['s']-.1)*sr):int((l['e']+.3)*sr)]);r.decode_stream(s);print(l['text'],'=>',s.result.text)
