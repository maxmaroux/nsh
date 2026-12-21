import { mount, signal, Text, View } from "nsh";
import { Input } from "nsh/base";

function App() {
  const value = signal("Alpha Bravo Charlie");
  const options = {autoCorrect: false, multiline: true, scrollbar: false, submitBehavior: "submit"} as const;
  return (
    <View class="flex-1 bg-white" style={{ padding: 24 }}>
      <Text class="text-black">Value · controlled</Text>
      <View style={{ width: 224, height: 136, marginTop: 8 }}>
        <Input testID="value" {...options} value={value()}
          onChange={e => value.set(e.value)}
          style={{ width: 224, minHeight: 30, fontSize: 16, lineHeight: 24, paddingHorizontal: 7, paddingVertical: 3,
            color: "#151515", backgroundColor: "#e5f1ff", caretColor: "#ff0050" }} />
      </View>
      <Text class="text-black">Board · defaultValue</Text>
      <View class="flex-row items-start" style={{ width: 224, height: 136, marginTop: 8 }}>
        <Input testID="board" {...options} defaultValue="Alpha Bravo Charlie"
          class="min-w-0 flex-1"
          style={{ fontSize: 14, fontWeight: "600", lineHeight: 20, paddingHorizontal: 8, paddingVertical: 2,
            color: "#151515", backgroundColor: "#e5f1ff", caretColor: "#ff0050" }} />
      </View>
    </View>
  );
}
mount(App);
