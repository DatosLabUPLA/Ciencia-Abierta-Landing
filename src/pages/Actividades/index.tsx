// Core Dependencies
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Components
import Actividad from "@/components/Actividad";
import DescripcionActividadModal from "@/components/DescripcionActividadModal";
import type { IDescripcionActividad } from "@/components/DescripcionActividadModal";

// Constants
import { delayChildrenVariant } from "@/constants/animate-presence-variants";

// Data
import ActividadesData from "@/data/actividades";

// Styles
import styles from "./index.module.scss";

const Actividades = () => {
    const [selectedPost, setSelectedPost] = useState<IDescripcionActividad>();

    // Más reciente primero, sin importar el orden en que estén en el archivo de datos
    const actividadesOrdenadas = useMemo(
        () => [...ActividadesData].sort((a, b) => b.sortDate.localeCompare(a.sortDate)),
        []
    );

    return (
        <motion.div
            initial = "hidden"
            whileInView = "visible"
            variants = {delayChildrenVariant}
            viewport = {{ once: true, amount: "some" }}
            className = {styles["actividades__container"]}
        >
            {
                actividadesOrdenadas.map(
                    (actividad) => (
                        <Actividad
                            key = {actividad.name}
                            name = {actividad.name}
                            date = {actividad.date}
                            imagePath = {actividad.imagePath}
                            description = {actividad.description}
                            handleSelectPost = {() => setSelectedPost(actividad)}
                        />
                    )
                )
            }
            <AnimatePresence>
            {
                selectedPost &&
                <DescripcionActividadModal
                    actividad = {selectedPost}
                    handleCloseModal = {() => setSelectedPost(undefined)}
                />
            }
            </AnimatePresence>
        </motion.div>
    );
}

export default Actividades;
