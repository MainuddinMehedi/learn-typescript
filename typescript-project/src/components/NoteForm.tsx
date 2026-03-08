// import { useRef } from "react";
import { Col, Form, Row, Stack } from "react-bootstrap";
import { Link } from "react-router-dom";
import CreatableSelect from "react-select/creatable";

const NoteForm = () => {
    // const titleRef = useRef

  return (
    <Form>
      <Stack gap={4}>
        <Row>
          <Col>
            <Form.Group controlId="title">
              <Form.Label>Title</Form.Label>
              <Form.Control required />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId="title">
              <Form.Label>Tags</Form.Label>
              <CreatableSelect isMulti />
            </Form.Group>
          </Col>
        </Row>
        <Form.Group controlId="title">
          <Form.Label>Body</Form.Label>
          <Form.Control required as="textarea" rows={15} />
        </Form.Group>
        <Stack direction="horizontal" gap={2} className="justify-content-end">
          <button type="submit" className="btn btn-primary">
            Save
          </button>
          <Link to="..">
            <button type="button" className="btn btn-outline-secondary">
              Cancel
            </button>
          </Link>
        </Stack>
      </Stack>
    </Form>
  );
};

export default NoteForm;
