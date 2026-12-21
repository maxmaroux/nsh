import { mount, Scroll, Text, View, signal } from "nsh";
import { Input } from "nsh/base";

const count = 440;
const rows = Array.from({length: count}, (_,i) => i);
function App() {
  const value=signal("Alpha Bravo Charlie");
  return (
    <Scroll class="flex-1 bg-white">
      <View style={{padding:24}}>
        <Text class="text-black">Value · {count} rows</Text>
        <View class="flex-row items-start" style={{width:224,marginTop:8}}>
          <Input testID="value" value={value()} onChange={e=>value.set(e.value)}
            autoCorrect={false} multiline scrollbar={false} submitBehavior="submit"
            style={{width:224,minHeight:30,fontSize:16,lineHeight:24,paddingHorizontal:7,paddingVertical:3,
              color:"#151515",backgroundColor:"#e5f1ff",caretColor:"#ff0050"}}/>
        </View>
        <View style={{height:120}} />
        {rows.map(i=>(
          <View class="flex-row items-start" style={{height:32}}>
            <Text style={{width:64}}>Item {i}</Text>
            <View class="flex-1"><Text>Workspace row</Text></View>
            <Input defaultValue={"Value "+i} multiline scrollbar={false} style={{width:112,fontSize:16,lineHeight:24,minHeight:30}}/>
          </View>
        ))}
      </View>
    </Scroll>
  );
}
mount(App);
