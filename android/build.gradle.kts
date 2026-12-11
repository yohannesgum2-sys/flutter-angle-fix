allprojects {
    repositories {
        google()
        mavenCentral()
    }
}

val appBuildDir = rootProject.layout.buildDirectory.dir("../../build").get()
rootProject.layout.buildDirectory.set(appBuildDir)
subprojects {
    project.layout.buildDirectory.set(appBuildDir.dir(project.name))
}
subprojects {
    project.evaluationDependsOn(":app")
}

tasks.register<Delete>("clean") {
    delete(rootProject.layout.buildDirectory)
}
