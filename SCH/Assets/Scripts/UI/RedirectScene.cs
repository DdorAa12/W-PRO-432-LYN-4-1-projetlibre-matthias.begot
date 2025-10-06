using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;

public class RedirectScene : MonoBehaviour
{
    public Button redirectLearning;
    public Button redirectProfessional;
    public Button redirectExam;
    public Button redirectChoiceMode;
    public Button returnBackArrow;

    public PopupManager popupManager; // appelle la pop up de confirmation au retour sur le menu principal (choice mode)

    void Start()
    {
        if (redirectLearning != null)
        {
            redirectLearning.onClick.AddListener(() => LoadScene("LearningMenuTest"));
        }

        if (redirectProfessional != null)
        {
            redirectProfessional.onClick.AddListener(() => LoadScene("ProfessionalMenuTest"));
        }

        if (redirectExam != null)
        {
            redirectExam.onClick.AddListener(() => LoadScene("ExamMenuTest"));
        }

        if (redirectChoiceMode != null)
        {
            redirectChoiceMode.onClick.AddListener(() => LoadScene("ChoiceMode"));
        }

        if (returnBackArrow != null)
        {
            returnBackArrow.onClick.AddListener(ShowReturnPopup);
        }
    }

    void LoadScene(string sceneName)
    {
        Debug.Log("Redirection vers " + sceneName);
        SceneManager.LoadScene(sceneName);
    }

    void ShowReturnPopup()
    {
        if (popupManager != null)
        {
            popupManager.ShowPopup(() => LoadScene("ChoiceMode"));
        }
        else
        {
            Debug.LogError("PopupManager n'est pas assigné !");
        }
    }
}