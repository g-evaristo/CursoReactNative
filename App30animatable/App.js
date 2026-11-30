// Documentação oficial do Animatable:
// https://github.com/oblador/react-native-animatable

// Para instalar, utilize:
// npx expo install react-native-animatable
import { use, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

// Importe o animatable
import * as Animatable from 'react-native-animatable';

const ButtonAnimated = Animatable.createAnimatableComponent(TouchableOpacity);

export default function App(){
  const buttonRef = useRef(null);

  function clicou(){
    buttonRef.current.bounce();
  }

  return(
    <View style={styles.container}>
      <Animatable.Text 
        style={styles.title}
        animation="bounce"
        iterationCount={3}
        duration={5000}
        >
        Gabriel Evaristo
      </Animatable.Text>

      <ButtonAnimated 
        style={styles.btn} 
        animation="slideInDown" 
        ref={buttonRef}
        onPress={clicou}>
          <Text style={styles.btnText}>Animar</Text>
      </ButtonAnimated>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  title:{
    fontSize: 25
  },
  btn:{
    width: "70%",
    height: 30,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
    margin: 25
  },
  btnText:{
    color: "#FFF",
  }
});