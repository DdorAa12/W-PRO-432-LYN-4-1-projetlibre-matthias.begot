using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;
using System.Collections;

public class LeftBarMenuNavigation : MonoBehaviour
{
    public Button redirectMenuHome;
    public Button redirectMenuLearning;
    public Button redirectMenuProfessional;
    public Button redirectMenuExam;

    public Button redirectUserProfile;

    void Start()
    {
        Debug.Log("LeftBarMenuNavigation script démarré");

        if (redirectMenuHome != null)
        {
            redirectMenuHome.onClick.AddListener(() => StartCoroutine(LoadSceneAsync("CategoryMenu")));
            Debug.Log("Listener ajouté pour l'écran du choix de mode de jeu");
        }
        else
        {
            Debug.LogError("Le bouton de redirection vers l'écran du choix des catégories n'existe pas");
        }

        if (redirectMenuLearning != null)
        {
            redirectMenuLearning.onClick.AddListener(() => StartCoroutine(LoadSceneAsync("LearningMenuTest")));
            Debug.Log("Listener ajouté pour l'écran du mode apprentissage");
        }
        else
        {
            Debug.LogError("Le bouton de redirection vers l'écran du mode d'apprentissage n'existe pas");
        }

        if (redirectMenuProfessional != null)
        {
            redirectMenuProfessional.onClick.AddListener(() => StartCoroutine(LoadSceneAsync("ProfessionalMenuTest")));
            Debug.Log("Listener ajouté pour l'écran du mode corps de métier");
        }
        else
        {
            Debug.LogError("Le bouton de redirection vers l'écran du mode de corps de métier n'existe pas");
        }

        if (redirectMenuExam != null)
        {
            redirectMenuExam.onClick.AddListener(() => StartCoroutine(LoadSceneAsync("ExamMenuTest")));
            Debug.Log("Listener ajouté pour l'écran du mode examen");
        }
        else
        {
            Debug.LogError("Le bouton de redirection vers l'écran du mode examen n'existe pas");
        }

        if (redirectUserProfile != null)
        {
            redirectUserProfile.onClick.AddListener(() => StartCoroutine((LoadSceneAsync("ProfileMenu"))));
            Debug.Log("Listener ajouté pour l'écran du profil utilisateur");
        }
    }

    IEnumerator LoadSceneAsync(string sceneName)
    {
        Debug.Log("Tentative de chargement asynchrone de la scène : " + sceneName);
        
        // async permet aux scènes de s'exécuter simultanément, différent de chargement de scène une par une

        AsyncOperation asyncLoad = SceneManager.LoadSceneAsync(sceneName);

        while (!asyncLoad.isDone)
        {
            Debug.Log("Chargement en cours : " + (asyncLoad.progress * 100) + "%");
            yield return null;
        }

        Debug.Log("Scène " + sceneName + " chargée !");
    }
}
