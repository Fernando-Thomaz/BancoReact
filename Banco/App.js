// importações
import React, { Component } from "react";
import { Switch, TextInput, View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import Slider from "@react-native-community/slider";
import { Picker } from '@react-native-picker/picker';

// objeto App
class App extends Component {
  // construtor
  constructor(props) {
    super(props)

    // propriedades do objeto
    this.state = {
      genero: "Homem",
      professor: 0, 
      limite: 0,
    };

    this.setProfessor = this.setProfessor.bind(this)

    this.setLimite = this.setLimite.bind(this)

    this.setGenero = this.setGenero.bind(this)
  }

  //funcoes
  setLimite(value) {
    this.setState ({
      limite: value
    })
  }

  setProfessor(value) {
    this.setState ({
      professor: value
    })
  }

  setGenero(value) {
    this.setState ({
      genero: value
    })
  }

  // renderização da tela
  render() {
    // oque aparece na tela
    return (
      // body
      <View style={styles.container}>

        {/* container do cronometro */}
        <View style={styles.containerQuadrado}>

          <View style={styles.containerCadastro}>
            {/* input do nome */}
            <TextInput 
            style={styles.input} 
            placeholder="Nome" 
            onChangeText={newText => setText (newText)}/>

            {/* input */}
            <TextInput 
            style={styles.input} 
            placeholder="Idade" 
            onChangeText={newText => setText (newText)}/>

            <Picker 
            style={styles.picker}
            selectedValue = {this.state.genero}
            onValueChange={(value) => this.setGenero(value)}
            >
              <Picker.Item label="Mulher" value="Mulher"/>
              <Picker.Item label="Homem" value="Homem"/>
            </Picker>

            <Text>{this.state.genero}</Text>

            <View style={styles.containerSlider}>

              <Text style={styles.numeroSlider}>{this.state.limite.toFixed(1)}</Text>

              {/* slider */}
              <Slider style={styles.slide} 
              minimumValue={0} 
              maximumValue={1} 
              step={0.1}
              minimumTrackTintColor="#FFFFFF" 
              maximumTrackTintColor="#000000"
              value={this.state.limite}
              onValueChange={(value) => this.setLimite(value)}            
              />

            </View>

            <View style={styles.swi}>

              <Text style={styles.textoSwitch}>Professor</Text>

              {/* switch */}
              <Switch
              trackColor={{false: "#767577", true: "81b0ff"}}
              ios_backgroundColor="#3e3e3e"
              value={this.state.professor}
              onValueChange={(value) => this.setProfessor(value)}/>

            </View>

            {/* botao de cadastrar */}
            <TouchableOpacity style={styles.btn}>

              <Text style={styles.btnTexto}>Abrir Conta</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };
};

// estilização
const styles = StyleSheet.create({
  containerQuadrado: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "gray",
    height: "60%",
    width: "90%",
    borderRadius: 20,
  },

  containerCadastro: {
    justifyContent: "top",
    alignItems: "center",
    height: "90%",
    width: "85%",
    borderRadius: 20,
  },

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },

  slide: {
    width: "100%",
    height: 20,
  },

  picker: {
    height: "6%",
    width: "30%",
    alignItems: "left",
  },

  numeroSlider: {
    fontSize: 25,
    fontWeight: "bold",
    marginRight: 10,
  },

  containerSlider: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: "10%",
    width: "87%",
  },

  btn: {
    backgroundColor: "white",
    borderRadius: 20,
    height: "8%",
    width: "75%",
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  btnTexto: {
    fontSize: 20,
    fontWeight: "bold",
    color: "gray",
  },

  input: {
    height: 50,
    width: "100%",
    fontSize: 30,
    fontWeight: "bold"
  },

  swi: {
    flexDirection: "row",
    width: "100%",
  },

  textoSwitch: {
    color: "lightgray",
    fontWeight: "bold",
    fontSize: 30,
    marginRight: 10,
  },
});

// exporta o App pro index
export default App;

// npx expo start para iniciar o app