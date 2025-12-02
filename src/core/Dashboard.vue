<template>

      <!-- Topbar -->
      <TopBar/>
  <div>

    <!-- LeftSidebar -->

    <!-- RigthSidebar -->
    <RightSideBar/>

    <!-- Contenido central -->
    <div>
      
      <div>

        <!-- Sección: Próximas a cerrar -->
        <section>
          <h2>Encuestas Próximas a Cerrar</h2>

          <DashboardCards :items="closingSurveys" />
        </section>

        <!-- Sección: Recientes -->
        <section>
          <h2>Encuestas Recientes</h2>

          <DashboardCards :items="recentSurveys" />
        </section>

        <!-- Estados Generales -->
        <section>
          <h2>Estados Generales</h2>

          <div>

            <div>
              <p>0</p>
              <p>
                ✓ Completadas
              </p>
            </div>

            <div>
              <p>0</p>
              <p>
                ⏸ En progreso
              </p>
            </div>

            <div>
              <p>0</p>
              <p>
                ⛔ Pendientes
              </p>
            </div>

          </div>
        </section>

      </div>

    </div>

  </div>
</template>

<script setup>
import DashboardCards from "@/shared/DasboardCards.vue";
import LeftSideBar from "@/shared/LeftSideBar.vue";
import RightSideBar from "@/shared/RightSideBar.vue";
import TopBar from "@/shared/TopBar.vue";

const closingSurveys = ["Encuesta1", "Encuesta2", "Encuesta3"];
const recentSurveys = ["EncuestaA", "EncuestaB", "EncuestaC"];
</script>

