import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Image
} from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [curso, setCurso] = useState('');
  const [disciplina, setDisciplina] = useState('');
  const [descricao, setDescricao] = useState('');
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    console.log('App iniciado');
  }, []);

  function enviar() {
    setMostrar(true);
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* FOTO */}
      <Image
        source={require('./assets/fiap.png')} // ou sua foto aqui
        style={styles.imagem}
      />

      <Text style={styles.titulo}>Cadastro de Aluno</Text>

      {/* CARD */}
      <View style={styles.card}>

        <TextInput
          placeholder="Nome"
          style={styles.input}
          value={nome}
          onChangeText={setNome}
        />

        <TextInput
          placeholder="Curso"
          style={styles.input}
          value={curso}
          onChangeText={setCurso}
        />

        <TextInput
          placeholder="Disciplina"
          style={styles.input}
          value={disciplina}
          onChangeText={setDisciplina}
        />

        <TextInput
          placeholder="Descrição"
          style={styles.input}
          value={descricao}
          onChangeText={setDescricao}
        />

        <Button title="Enviar" onPress={enviar} />

      </View>

      {mostrar && (
        <View style={styles.resultado}>
          <Text style={styles.texto}>Nome: {nome}</Text>
          <Text style={styles.texto}>Curso: {curso}</Text>
          <Text style={styles.texto}>Disciplina: {disciplina}</Text>
          <Text style={styles.texto}>Descrição: {descricao}</Text>
        </View>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#eef2ff'
  },
  imagem: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginBottom: 20,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: '#e11d48', // vermelho bonito 🔥
    backgroundColor: '#fff'
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#111'
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    color: '#000'
  },
  resultado: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#e0e7ff'
  },
  texto: {
    fontSize: 16,
    marginBottom: 5,
    color: '#111'
  }
});