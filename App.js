import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';

const API_GET = 'http://10.0.2.2/API-PHP/coontroller/Usuario.php?op=GetAll';
const API_INSERT = 'http://10.0.2.2/API-PHP/coontroller/Usuario.php?op=Insert';

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Controla si mostramos la lista o el formulario
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // Campos del formulario
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [direccion, setDireccion] = useState('');
  const [telefono, setTelefono] = useState('');

  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  // =========================
  // OBTENER USUARIOS
  // =========================
  const obtenerUsuarios = async () => {
    try {
      setCargando(true);
      setError('');

      const respuesta = await fetch(API_GET);

      if (!respuesta.ok) {
        throw new Error('Error HTTP: ' + respuesta.status);
      }

      const datos = await respuesta.json();
      setUsuarios(datos);
    } catch (err) {
      console.error('Error al consultar la API:', err);
      setError('No se pudieron cargar los usuarios');
    } finally {
      setCargando(false);
    }
  };

  // =========================
  // LIMPIAR FORMULARIO
  // =========================
  const limpiarFormulario = () => {
    setNombre('');
    setEmail('');
    setContrasena('');
    setDireccion('');
    setTelefono('');
  };


// =========================
// EDITAR USUARIO
// =========================
const editarUsuario = (usuario) => {
  setUsuarioEditando(usuario);

  setNombre(usuario.nombre || '');
  setEmail(usuario.email || '');
  setContrasena(usuario.contrasena || '');
  setDireccion(usuario.direccion || '');
  setTelefono(usuario.telefono || '');

  setMostrarFormulario(true);
};


// =========================
// ACTUALIZAR USUARIO
// =========================
const actualizarUsuario = async () => {
  if (!usuarioEditando) {
    return;
  }

  if (!nombre.trim()) {
    Alert.alert('Campo obligatorio', 'Ingrese el nombre del usuario.');
    return;
  }

  if (!email.trim()) {
    Alert.alert('Campo obligatorio', 'Ingrese el correo electrónico.');
    return;
  }

  if (!contrasena.trim()) {
    Alert.alert('Campo obligatorio', 'Ingrese la contraseña.');
    return;
  }

  if (!direccion.trim()) {
    Alert.alert('Campo obligatorio', 'Ingrese la dirección.');
    return;
  }

  if (!telefono.trim()) {
    Alert.alert('Campo obligatorio', 'Ingrese el teléfono.');
    return;
  }

  try {
    setGuardando(true);

    const respuesta = await fetch(
      'http://10.0.2.2/API-PHP/coontroller/Usuario.php?op=Update',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id_usuario: usuarioEditando.id_usuario,
          nombre: nombre.trim(),
          email: email.trim(),
          contrasena: contrasena.trim(),
          direccion: direccion.trim(),
          telefono: telefono.trim(),
          estado: 'ACTIVO',
        }),
      }
    );

    const datos = await respuesta.json();

    console.log('Respuesta actualización:', datos);

    if (!respuesta.ok) {
      throw new Error(
        datos.message || 'No se pudo actualizar el usuario'
      );
    }

    Alert.alert(
      'Usuario actualizado',
      'El usuario fue actualizado correctamente.',
      [
        {
          text: 'OK',
          onPress: async () => {
            limpiarFormulario();
            setUsuarioEditando(null);
            setMostrarFormulario(false);
            await obtenerUsuarios();
          },
        },
      ]
    );
  } catch (err) {
    console.error('Error al actualizar usuario:', err);

    Alert.alert(
      'Error',
      'No se pudo actualizar el usuario. Revise la conexión con la API.'
    );
  } finally {
    setGuardando(false);
  }
};


  // =========================
  // GUARDAR USUARIO
  // =========================
  const guardarUsuario = async () => {
    console.log('BOTON GUARDAR PRESIONADO');
    // Validaciones básicas
    if (!nombre.trim()) {
      Alert.alert('Campo obligatorio', 'Ingrese el nombre del usuario.');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Campo obligatorio', 'Ingrese el correo electrónico.');
      return;
    }

    if (!contrasena.trim()) {
      Alert.alert('Campo obligatorio', 'Ingrese la contraseña.');
      return;
    }

    if (!direccion.trim()) {
      Alert.alert('Campo obligatorio', 'Ingrese la dirección.');
      return;
    }

    if (!telefono.trim()) {
      Alert.alert('Campo obligatorio', 'Ingrese el teléfono.');
      return;
    }

    try {
      setGuardando(true);

      const respuesta = await fetch(API_INSERT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: nombre.trim(),
          email: email.trim(),
          contrasena: contrasena.trim(),
          direccion: direccion.trim(),
          telefono: telefono.trim(),
          estado: 'ACTIVO',
        }),
      });

      const datos = await respuesta.json();

      console.log('Respuesta del servidor:', datos);

      if (!respuesta.ok) {
        throw new Error(
          datos.message || 'No se pudo registrar el usuario'
        );
      }

      Alert.alert(
        'Usuario registrado',
        'El usuario fue agregado correctamente.',
        [
          {
            text: 'OK',
            onPress: async () => {
              limpiarFormulario();
              setMostrarFormulario(false);
              await obtenerUsuarios();
            },
          },
        ]
      );
    } catch (err) {
      console.error('Error al guardar usuario:', err);

      Alert.alert(
        'Error',
        'No se pudo registrar el usuario. Revise la conexión con la API.'
      );
    } finally {
      setGuardando(false);
    }
  };

  // =========================
  // MOSTRAR USUARIO
  // =========================
  const renderUsuario = ({ item }) => (
  <View style={styles.usuario}>

    <Text style={styles.nombre}>
      {item.nombre}
    </Text>

    <Text style={styles.dato}>
      ID: {item.id_usuario}
    </Text>

    <Text style={styles.dato}>
      Email: {item.email}
    </Text>

    <Text style={styles.dato}>
      Teléfono: {item.telefono}
    </Text>

    <Text style={styles.dato}>
      Dirección: {item.direccion}
    </Text>

    <TouchableOpacity
      style={styles.botonEditar}
      onPress={() => editarUsuario(item)}
    >
      <Text style={styles.textoBoton}>
        ✏️ Editar
      </Text>
    </TouchableOpacity>

  </View>
);

  // =========================
  // CARGANDO
  // =========================
  if (cargando && !mostrarFormulario) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#f5f5f5"
        />

        <ActivityIndicator size="large" color="#0000ff" />

        <Text style={styles.cargando}>
          Cargando usuarios...
        </Text>
      </SafeAreaView>
    );
  }

  // =========================
  // FORMULARIO AGREGAR
  // =========================
  if (mostrarFormulario) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#f5f5f5"
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.titulo}>
            MiAppNative
          </Text>

          <Text style={styles.subtitulo}>
  {usuarioEditando
    ? 'EDITAR USUARIO'
    : 'AGREGAR USUARIO'}
</Text>

          <View style={styles.formulario}>

            <Text style={styles.label}>
              Nombre
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Ingrese el nombre"
              value={nombre}
              onChangeText={setNombre}
            />

            <Text style={styles.label}>
              Email
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Ingrese el correo"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>
              Contraseña
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Ingrese la contraseña"
              secureTextEntry
              value={contrasena}
              onChangeText={setContrasena}
            />

            <Text style={styles.label}>
              Teléfono
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Ingrese el teléfono"
              keyboardType="phone-pad"
              value={telefono}
              onChangeText={setTelefono}
            />

            <Text style={styles.label}>
              Dirección
            </Text>

            <TextInput
              style={[
                styles.input,
                styles.inputDireccion,
              ]}
              placeholder="Ingrese la dirección"
              multiline
              value={direccion}
              onChangeText={setDireccion}
            />

            <TouchableOpacity
  style={styles.botonGuardar}
  onPress={
    usuarioEditando
      ? actualizarUsuario
      : guardarUsuario
  }
  disabled={guardando}
>
  {guardando ? (
    <ActivityIndicator color="#ffffff" />
  ) : (
    <Text style={styles.textoBoton}>
      {usuarioEditando
        ? 'Actualizar Usuario'
        : 'Guardar Usuario'}
    </Text>
  )}
</TouchableOpacity>

            <TouchableOpacity
              style={styles.botonCancelar}
              onPress={() => {
  limpiarFormulario();
  setUsuarioEditando(null);
  setMostrarFormulario(false);
}}
              disabled={guardando}
            >
              <Text style={styles.textoBotonCancelar}>
                Cancelar
              </Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // =========================
  // LISTADO PRINCIPAL
  // =========================
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#f5f5f5"
      />

      <Text style={styles.titulo}>
        MiAppNative
      </Text>

      <Text style={styles.subtitulo}>
        Usuarios registrados
      </Text>

      {/* BOTÓN AGREGAR */}
      <TouchableOpacity
        style={styles.botonAgregar}
       onPress={() => {
  limpiarFormulario();
  setUsuarioEditando(null);
  setMostrarFormulario(true);
}}
      >
        <Text style={styles.textoBoton}>
          + Agregar Usuario
        </Text>
      </TouchableOpacity>

      {error ? (
        <Text style={styles.error}>
          {error}
        </Text>
      ) : null}

      <FlatList
        data={usuarios}
        keyExtractor={(item) =>
          item.id_usuario?.toString()
        }
        renderItem={renderUsuario}
        ListEmptyComponent={
          <Text style={styles.vacio}>
            No hay usuarios registrados.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

// =========================
// ESTILOS
// =========================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },


  botonEditar: {
  marginTop: 12,
  backgroundColor: '#007bff',
  padding: 12,
  borderRadius: 8,
  alignItems: 'center',
},

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#1a1a1a',
  },

  subtitulo: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333333',
  },

  botonAgregar: {
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },

  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  usuario: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    elevation: 2,
  },

  nombre: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#000000',
  },

  dato: {
    fontSize: 15,
    marginBottom: 4,
    color: '#444444',
  },

  formulario: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 12,
    elevation: 2,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    marginTop: 8,
    color: '#333333',
  },

  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },

  inputDireccion: {
    minHeight: 80,
    textAlignVertical: 'top',
  },

  botonGuardar: {
    backgroundColor: '#28a745',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },

  botonCancelar: {
    backgroundColor: '#dddddd',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBotonCancelar: {
    color: '#333333',
    fontSize: 16,
    fontWeight: 'bold',
  },

  cargando: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 16,
    color: '#666666',
  },

  error: {
    color: '#d9534f',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 10,
  },

  vacio: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: '#888888',
  },
});