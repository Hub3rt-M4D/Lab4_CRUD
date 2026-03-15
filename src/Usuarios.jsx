import React from "react";
import {
  Table,
  Button,
  Container,
  FormGroup,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";

const dataBase = [
  { id: 1, nombre: "Jorge Carranza", empresa: "Tec" },
  { id: 2, nombre: "Ramon Velez", empresa: "Banorte" },
  { id: 3, nombre: "Hugo Sanchez", empresa: "Real Madrid" },
  { id: 4, nombre: "Rafael Marquez", empresa: "Barcelona" },
  { id: 5, nombre: "Carlos Alcaraz", empresa: "Mallorca" },
  { id: 6, nombre: "N.Djokovic", empresa: "Serbia" },
  { id: 7, nombre: "Sergio Perez", empresa: "Cadillac" },
  { id: 8, nombre: "Max Verstapen", empresa: "Oracle Red Bull Racing" },
  { id: 9, nombre: "Carlos Sainz", empresa: "Williams Racing" },
  { id: 10, nombre: "Cristiano Ronaldo", empresa: "Real Madrid" },
];

class Usuarios extends React.Component {
  state = {
    data: dataBase,
    modalActualizar: false,
    modalInsertar: false,
    form: {
      id: "",
      nombre: "",
      empresa: "",
    },
  };

  mostrarModalActualizar = (dato) => {
    this.setState({
      form: dato,
      modalActualizar: true,
    });
  };

  cerrarModalActualizar = () => {
    this.setState({ modalActualizar: false });
  };

  mostrarModalInsertar = () => {
    this.setState({
      modalInsertar: true,
      form: { id: "", nombre: "", empresa: "" },
    });
  };

  cerrarModalInsertar = () => {
    this.setState({ modalInsertar: false });
  };

  editar = (dato) => {
    const nuevoArreglo = this.state.data.map((registro) => {
      if (dato.id === registro.id) {
        return { ...registro, nombre: dato.nombre, empresa: dato.empresa };
      }
      return registro;
    });
    this.setState({ data: nuevoArreglo, modalActualizar: false });
  };

  eliminar = (dato) => {
    const opcion = window.confirm(
      `Estas seguro que deseas eliminar el elemento ${dato.id}?`
    );
    if (opcion) {
      const nuevoArreglo = this.state.data.filter(
        (registro) => registro.id !== dato.id
      );
      this.setState({ data: nuevoArreglo });
    }
  };

  insertar = () => {
    const valorNuevo = { ...this.state.form };
    valorNuevo.id =
      this.state.data.length > 0
        ? Math.max(...this.state.data.map((d) => d.id)) + 1
        : 1;

    this.setState({
      data: [...this.state.data, valorNuevo],
      modalInsertar: false,
    });
  };

  handleChange = (e) => {
    this.setState({
      form: {
        ...this.state.form,
        [e.target.name]: e.target.value,
      },
    });
  };

  render() {
    return (
      <>
        <Container className="crud-container">
          <div className="section-header">
            <h2>Gestion de Usuarios</h2>
            <Button color="success" onClick={this.mostrarModalInsertar}>
              + Nuevo Usuario
            </Button>
          </div>
          <Table className="custom-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Empresa</th>
                <th>Accion</th>
              </tr>
            </thead>
            <tbody>
              {this.state.data.map((dato) => (
                <tr key={dato.id}>
                  <td>{dato.id}</td>
                  <td>{dato.nombre}</td>
                  <td>
                    <span className="badge-dept">{dato.empresa}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <Button
                        color="primary"
                        size="sm"
                        onClick={() => this.mostrarModalActualizar(dato)}
                      >
                        Editar
                      </Button>
                      <Button
                        color="danger"
                        size="sm"
                        onClick={() => this.eliminar(dato)}
                      >
                        Eliminar
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Container>

        {/* Modal Insertar */}
        <Modal isOpen={this.state.modalInsertar}>
          <ModalHeader>
            <div>
              <h3>Insertar Usuario</h3>
            </div>
          </ModalHeader>
          <ModalBody>
            <FormGroup>
              <label>Id:</label>
              <input
                className="form-control"
                readOnly
                type="text"
                value={
                  this.state.data.length > 0
                    ? Math.max(...this.state.data.map((d) => d.id)) + 1
                    : 1
                }
              />
            </FormGroup>
            <FormGroup>
              <label>Nombre:</label>
              <input
                className="form-control"
                name="nombre"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>
            <FormGroup>
              <label>Empresa:</label>
              <input
                className="form-control"
                name="empresa"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>
          </ModalBody>
          <ModalFooter>
            <Button color="primary" onClick={this.insertar}>
              Insertar
            </Button>
            <Button color="danger" onClick={this.cerrarModalInsertar}>
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>

        {/* Modal Actualizar */}
        <Modal isOpen={this.state.modalActualizar}>
          <ModalHeader>
            <div>
              <h3>Editar Usuario</h3>
            </div>
          </ModalHeader>
          <ModalBody>
            <FormGroup>
              <label>Id:</label>
              <input
                className="form-control"
                readOnly
                type="text"
                value={this.state.form.id}
              />
            </FormGroup>
            <FormGroup>
              <label>Nombre:</label>
              <input
                className="form-control"
                name="nombre"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.nombre}
              />
            </FormGroup>
            <FormGroup>
              <label>Empresa:</label>
              <input
                className="form-control"
                name="empresa"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.empresa}
              />
            </FormGroup>
          </ModalBody>
          <ModalFooter>
            <Button color="primary" onClick={() => this.editar(this.state.form)}>
              Editar
            </Button>
            <Button color="danger" onClick={this.cerrarModalActualizar}>
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>
      </>
    );
  }
}

export default Usuarios;
