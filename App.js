import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);

  function adicionarTarefa() {
    if (tarefa.trim() !== '') {
      setTarefas([...tarefas, {
        id: Date.now().toString(),
        nome: tarefa.trim()
      }]);
      setTarefa('');
    }
  }

  function excluirTarefa(id) {
    setTarefas(tarefas.filter(item => item.id !== id));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas Tarefas</Text>
      <Text style={styles.subtitulo}>Organize seu dia</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChangeText={setTarefa}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={adicionarTarefa}
      >
        <Text style={styles.textoBotao}>Adicionar</Text>
      </TouchableOpacity>

      <FlatList
        data={tarefas}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.nome}>{item.nome}</Text>

            <TouchableOpacity
              onPress={() => excluirTarefa(item.id)}
            >
              <Text style={styles.excluir}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 70,
    backgroundColor: '#f1f5f9'
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2563eb'
  },
  subtitulo: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 25
  },
  input: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cccccc',
    marginBottom: 10
  },
  botao: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20
  },
  textoBotao: {
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  item: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center'
  },
  nome: {
    fontSize: 16,
    flex: 1
  },
  excluir: {
    color: '#dc2626',
    fontWeight: 'bold'
  }
});