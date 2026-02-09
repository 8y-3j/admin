import { Fragment, useState } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import Lightbox from "yet-another-react-lightbox";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import ALLImages from '../../common/arreydata/Imagedata';

const Gallery = () => {
    //gallery function
    const [open, setOpen] = useState(false);

    const images = [
        "media40", "media41", "media42", "media43", "media44", "media45", "media46", "media60"
    ];
    return (
        <Fragment>

            <Pageheader homepage='Gallery' activepage='Apps' page='Gallery' />

            <Row>
                {images.map((image, index) => (
                    <Col lg={3} md={3} sm={6} className="col-12" key={index}>
                        <Link to="#" className="glightbox card" onClick={() => setOpen(true)}>
                            <img src={ALLImages(image)} alt={`image ${index}`} />
                        </Link>
                    </Col>
                ))}
                <Lightbox
                    open={open}
                    close={() => setOpen(false)}
                    plugins={[Fullscreen, Slideshow, Thumbnails, Zoom]}
                    zoom={{ maxZoomPixelRatio: 10, scrollToZoom: true }}
                    slides={images.map((image) => ({ src: ALLImages(image) }))}
                />
            </Row>
        </Fragment>
    );
};

export default Gallery;