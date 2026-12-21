import { List, Scroll, Text, View, mount } from "nsh";

const rows = Array.from({ length: 81 }, (_, i) => i);

function App() {
  return (
    <Scroll testID="page" class="flex-1">
      <List viewport="parent" each={rows} estimatedItemSize={30}
        stickyHeaderIndices={[0]} keyExtractor={i => String(i)}>
        {row => (
          <View class="h-[30px] flex-row items-center justify-between px-4"
            style={{ backgroundColor: row() === 0 ? "#93c5fd" : "#ffffff" }}>
            <Text>{row() === 0 ? "PINNED HEADER" : "Row " + row()}</Text>
            <Text>Column B</Text>
            <Text>Column C</Text>
          </View>
        )}
      </List>
    </Scroll>
  );
}

mount(App);
