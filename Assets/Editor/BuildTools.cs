using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

namespace Ninefold.EditorTools
{
    /// <summary>Creates the (empty) main scene and builds the game. The game itself is built from code at runtime.</summary>
    public static class BuildTools
    {
        const string ScenePath = "Assets/Scenes/Main.unity";

        [MenuItem("Ninefold/Create Main Scene")]
        public static void EnsureScene()
        {
            if (!File.Exists(ScenePath))
            {
                Directory.CreateDirectory("Assets/Scenes");
                var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
                EditorSceneManager.SaveScene(scene, ScenePath);
            }
            EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(ScenePath, true) };
        }

        [MenuItem("Ninefold/Build WebGL")]
        public static void BuildWebGL() => Build(BuildTarget.WebGL, "Builds/WebGL");

        [MenuItem("Ninefold/Build Windows")]
        public static void BuildWindows() => Build(BuildTarget.StandaloneWindows64, "Builds/Windows/Ninefold.exe");

        static void Build(BuildTarget target, string path)
        {
            EnsureScene();
            PlayerSettings.productName = "Ascension of the Ninefold Sky";
            PlayerSettings.companyName = "Ninefold";
            var report = BuildPipeline.BuildPlayer(new[] { ScenePath }, path, target, BuildOptions.None);
            Debug.Log($"Build {target}: {report.summary.result}");
            if (report.summary.result != UnityEditor.Build.Reporting.BuildResult.Succeeded) EditorApplication.Exit(1);
        }
    }
}
