import React from 'react';
import { View } from 'react-native';

function App() {
  return (
    <View
      style={{
        flex: 1,
        marginBottom: 50,
        backgroundColor: 'orange',
        flexDirection: 'column', // mude para 'row' para testar
        justifyContent: 'center', // flex-start | flex-end | space-between | space-around | center
        alignItems: 'stretch' // stretch | flex-start | flex-end | center
      }}
    >
      <View style={{ width: 70, height: 70, backgroundColor: 'powderblue' }} />

      <View style={{ width: 70, height: 70, backgroundColor: 'skyblue' }} />

      <View style={{ width: 70, height: 70, backgroundColor: 'steelblue' }} />
    </View>
  );
}

export default App;