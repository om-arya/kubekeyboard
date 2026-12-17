import Key from '@/components/key';

export default function Piano() {
  return (
    <div className="flex flex-row">
      <Key note="C" />
      <Key note="C#" />
      <Key note="D" />
      <Key note="D#" />
      <Key note="E" />
      <Key note="F" />
      <Key note="F#" />
      <Key note="G" />
      <Key note="G#" />
      <Key note="A" />
      <Key note="A#" />
      <Key note="B" />
    </div>
  );
}
