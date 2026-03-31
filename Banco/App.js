// importações
import React, { Component } from "react";
import { Modal, Switch, TextInput, View, Text, StyleSheet, Image, TouchableOpacity, Platform } from "react-native";
import Slider from "@react-native-community/slider";
import { Picker } from '@react-native-picker/picker';

// objeto App
class App extends Component {
  // construtor
  constructor(props) {
    super(props)

    // propriedades do objeto
    this.state = {
      nome: "",
      idade: 0,
      genero: "Homem",
      limite: 0,
      professor: false,
      stateprofessor: "",
      visivel: 0,
      erro: "",
    };

    this.setProfessor = this.setProfessor.bind(this)

    this.setLimite = this.setLimite.bind(this)

    this.setGenero = this.setGenero.bind(this)

    this.setNome = this.setNome.bind(this)

    this.setIdade = this.setIdade.bind(this)

    this.setVisivelNao = this.setVisivelNao.bind(this)

    this.setVisivelSim = this.setVisivelSim.bind(this)

    this.setErro = this.setErro.bind(this)
  }

  //funcoes
  setVisivelNao() {
    this.setState ({
      visivel: false
    })
  }

  setVisivelSim() {
    if (this.state.nome != "" && this.state.idade != 0 && this.state.limite != 0) {
      this.setState ({
      visivel: true
      })
    }
    else {
      this.setErro()
    }
  }

  setLimite(value) {
    this.setState ({
      limite: value
    })
  }

  setProfessor(value) {
    this.setState ({
      professor: value
    })
    if (this.state.professor == true) {
      this.setState ({
        stateprofessor: "Sim"
      })
    }
    else {
      this.setState ({
        stateprofessor: "Não"
      })
    }
  }

  setGenero(value) {
    this.setState ({
      genero: value
    })
  }

  setNome(value) {
    this.setState ({
      nome: value
    })
  }

  setIdade(value) {
    this.setState ({
      idade: value
    })
  }

  setErro() {
    this.setState ({
      erro: "Dados em branco"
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

            <Text style={styles.cadastro}>Cadastro</Text>

            <Text style={styles.erro}>{this.state.erro}</Text>

            {/* input do nome */}
            <TextInput 
            style={styles.input} 
            placeholder="Nome" 
            value={this.state.name}
            onChangeText={(value) => this.setNome (value)}/>

            {/* input da idade */}
            <TextInput 
            style={styles.input} 
            placeholder="Idade" 
            value={this.state.idade}
            onChangeText={(value) => this.setIdade (value)}/>

            {/* container de picker */}
            <View style={styles.containerPicker}>

              <Text style={styles.pickerTexto}>Genero:</Text>

              {/* picker */}
              <Picker 
              style={styles.picker}
              selectedValue = {this.state.genero}
              onValueChange={(value) => this.setGenero(value)}
              >
                <Picker.Item label="Mulher" value="Mulher"/>
                <Picker.Item label="Homem" value="Homem"/>
              </Picker>

            </View>

            <Text style={styles.textoSlider}>Limite da Conta:</Text>

            {/* container de slider */}
            <View style={styles.containerSlider}>

              <Text style={styles.numeroSlider}>{this.state.limite.toFixed(0)}</Text>

              {/* slider */}
              <Slider style={styles.slide} 
              minimumValue={0} 
              maximumValue={10000} 
              step={1000}
              minimumTrackTintColor="#FFFFFF" 
              maximumTrackTintColor="#000000"
              value={this.state.limite}
              onValueChange={(value) => this.setLimite(value)}            
              />

            </View>

            {/* container do switch */}
            <View style={styles.swi}>

              <Text style={styles.textoSwitch}>Professor:</Text>

              {/* switch */}
              <Switch
              trackColor={{false: "#767577", true: "81b0ff"}}
              ios_backgroundColor="#3e3e3e"
              value={this.state.professor}
              onValueChange={(value) => this.setProfessor(value)}/>

            </View>

            {/* botao de cadastrar */}
            <TouchableOpacity style={styles.btn} onPress={this.setVisivelSim}>

              <Text style={styles.btnTexto}>Abrir Conta</Text>
            </TouchableOpacity>
          </View>

          <Modal
          style={styles.containerModal}
          animationType='slide' 
          visible={this.state.visivel}>

            <View style={styles.containerModal}>
              <Text style={styles.informacaoTitulo}>Dados:</Text>
              <Text style={styles.informacao}>Nome: {this.state.nome}</Text>
              <Text style={styles.informacao}>Idade: {this.state.idade}</Text>
              <Text style={styles.informacao}>Genero: {this.state.genero}</Text>
              <Text style={styles.informacao}>Limite da Conta: {this.state.limite}</Text>
              <Text style={styles.informacao}>Professor: {this.state.stateprofessor}</Text>
              <TouchableOpacity style={styles.btnModal} onPress={this.setVisivelNao}>
                <Text style={styles.btnTexto}> Fechar </Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </View>
      </View>
    );
  };
};

// estilização
const styles = StyleSheet.create({
  erro: {
    color: "red",
    fontWeight: "bold",
    fontSize: 20,
  },

  containerModal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1883FF",
  },

  containerQuadrado: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1883FF",
    height: "70%",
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
    backgroundColor: "#C5DBFF",
  },

  cadastro: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 5,
  },

  containerPicker: {
    ...Platform.select({
      ios: {
        height: "30%",
        width: "100%",
        marginTop: 5,
      },
      android: {
        height: "15%",
        width: "100%",
        marginTop: 5,
      },
      default: {
        height: "15%",
        width: "100%",
        marginTop: 5,
      },
    }),
  },

  pickerTexto: {
    fontSize: 30,
    fontWeight: "bold",
    color: "black",
    marginTop: 5,
  },

  slide: {
    width: "100%",
    height: 20,
  },

  textoSlider: {
    fontSize: 30,
    fontWeight: "bold",
    color: "black",
    width: "100%",
    marginBottom: 5,
  },

  picker: {
    ...Platform.select({
      android: {
        width: "100%",
        height: 25,
        marginTop: 0,
      },
      ios: {
        width: "100%",
        height: 150,
        marginTop: -55,
      },
      default: {
        width: "100%",
        height: 25,
        marginTop: 0,
      },
    }),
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
    marginBottom: 5,
  },

  btn: {
    backgroundColor: "white",
    borderRadius: 20,
    height: "8%",
    width: "75%",
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  btnModal: {
    backgroundColor: "white",
    borderRadius: 20,
    height: "6%",
    width: "75%",
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  btnTexto: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1883FF",
  },

  input: {
    height: 50,
    width: "100%",
    fontSize: 30,
    fontWeight: "bold",
    backgroundColor: "white",
    marginTop: 5,
    borderRadius: 9,
  },

  swi: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 5,
  },

  textoSwitch: {
    color: "black",
    fontWeight: "bold",
    fontSize: 30,
    marginRight: 10,
  },

  informacao: {
    fontSize: 30,
    fontWeight: "bold",
    color: "black",
    width: "100%",
    marginBottom: 5,
  },

  informacaoTitulo: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 5,
  },
});

// exporta o App pro index
export default App;

// npx expo start para iniciar o app