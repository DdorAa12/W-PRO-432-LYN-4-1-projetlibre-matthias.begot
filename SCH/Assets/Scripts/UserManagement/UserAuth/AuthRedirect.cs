using UnityEngine;
using UnityEngine.UI;

public class AuthRedirect : MonoBehaviour
{
    public Button registerButton;

    void Start()
    {
        if (registerButton != null)
        {
            registerButton.onClick.AddListener(OnRegisterButtonClick);
        }
        else
        {
            Debug.LogError("Le bouton d'inscription n'existe pas");
        }
    }

    void OnRegisterButtonClick()
    {
        Debug.Log("Le bouton d'inscription a été cliqué");

        Application.OpenURL("http://localhost:5173/auth/register");
    }
}
