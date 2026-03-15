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
  { id: 1, nombre: "Ana Garcia", departamento: "Recursos Humanos", empleados: 12 },
  { id: 2, nombre: "Luis Martinez", departamento: "Tecnologia", empleados: 25 },
  { id: 3, nombre: "Maria Lopez", departamento: "Finanzas", empleados: 8 },
  { id: 4, nombre: "Pedro Sanchez", departamento: "Marketing", empleados: 15 },
  { id: 5, nombre: "Sofia Rivera", departamento: "Operaciones", empleados: 30 },
];

class Manager extends React.Component {
  state = {
    data: dataBase,
    modalActualizar: false,
    modalInsertar: false,
    form: {
      id: "",
      nombre: "",
      departamento: "",
      empleados: "",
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
      form: { id: "", nombre: "", departamento: "", empleados: "" },
    });
  };

  cerrarModalInsertar = () => {
    this.setState({ modalInsertar: false });
  };

  editar = (dato) => {
    const nuevoArreglo = this.state.data.map((registro) => {
      if (dato.id === registro.id) {
        return {
          ...registro,
          nombre: dato.nombre,
          departamento: dato.departamento,
          empleados: dato.empleados,
        };
      }
      return registro;
    });
    this.setState({ data: nuevoArreglo, modalActualizar: false });
  };

  eliminar = (dato) => {
    const opcion = window.confirm(
      `Estas seguro que deseas eliminar al manager ${dato.nombre}?`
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
    valorNuevo.empleados = Number(valorNuevo.empleados) || 0;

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
            <h2>Gestion de Managers</h2>
            <Button color="success" onClick={this.mostrarModalInsertar}>
              + Nuevo Manager
            </Button>
          </div>
          <Table className="custom-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Departamento</th>
                <th>Empleados</th>
                <th>Accion</th>
              </tr>
            </thead>
            <tbody>
              {this.state.data.map((dato) => (
                <tr key={dato.id}>
                  <td>{dato.id}</td>
                  <td>{dato.nombre}</td>
                  <td>
                    <span className="badge-dept">{dato.departamento}</span>
                  </td>
                  <td>
                    <span className="badge-count">{dato.empleados}</span>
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
              <h3>Nuevo Manager</h3>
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
              <label>Departamento:</label>
              <input
                className="form-control"
                name="departamento"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>
            <FormGroup>
              <label>Empleados a cargo:</label>
              <input
                className="form-control"
                name="empleados"
                type="number"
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
              <h3>Editar Manager</h3>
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
              <label>Departamento:</label>
              <input
                className="form-control"
                name="departamento"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.departamento}
              />
            </FormGroup>
            <FormGroup>
              <label>Empleados a cargo:</label>
              <input
                className="form-control"
                name="empleados"
                type="number"
                onChange={this.handleChange}
                value={this.state.form.empleados}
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

export default Manager;
