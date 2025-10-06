using UnityEngine;
using UnityEngine.UI;
using TMPro;
using UnityEngine.SceneManagement;

public class Exam1Manager : MonoBehaviour
{
    [System.Serializable]
    public class Question
    {
        public string questionText;
        public string[] answers;
        public int correctAnswerIndex;
    }

    public TextMeshProUGUI questionText;
    public Button[] answerButtons;
    public Button nextButton;
    public TextMeshProUGUI timerText;  // Texte pour afficher le timer

    private int currentQuestionIndex = 0;
    private float timer = 20f; // 20 secondes par question
    private bool isTimerRunning = false;

    private Question[] questions = new Question[]
    {
        new Question { questionText = "Quelle est la capitale de la France ?", answers = new string[] { "Berlin", "Madrid", "Paris", "Rome" }, correctAnswerIndex = 2 },
        new Question { questionText = "Combien de pattes a une araignée ?", answers = new string[] { "4", "6", "8", "10" }, correctAnswerIndex = 2 }
    };

    void Start()
    {
        LoadQuestion();
        nextButton.onClick.AddListener(NextQuestion);
    }

    void Update()
    {
        if (isTimerRunning)
        {
            timer -= Time.deltaTime;

            if (timer <= 0)
            {
                timer = 0; // empêche d'afficher des valeurs négatives
                NextQuestion(); // passe à la question suivante lorsque le timer arrive à 0
            }

            // Formatage du timer en minutes:secondes (00:xx)
            float minutes = Mathf.Floor(timer / 60);
            float seconds = Mathf.Floor(timer % 60);
            timerText.text = string.Format("{0:00}:{1:00}", minutes, seconds);
        }
    }

    void LoadQuestion()
    {
        if (currentQuestionIndex >= questions.Length)
        {
            Debug.Log("Examen terminé, chargement de la scène de score...");
            SceneManager.LoadScene("Exam1FinalScore");
            return;
        }

        Question q = questions[currentQuestionIndex];
        questionText.text = q.questionText;
        
        questionText.alignment = TextAlignmentOptions.Center;

        // réinitialiser les couleurs des boutons comme après chaque question 
        ResetButtonColors();

        //  timer
        isTimerRunning = true;
        timer = 20f; // timer de 20 secondes

        for (int i = 0; i < answerButtons.Length; i++)
        {
            answerButtons[i].GetComponentInChildren<TextMeshProUGUI>().text = q.answers[i];
            int index = i;
            answerButtons[i].onClick.RemoveAllListeners();
            answerButtons[i].onClick.AddListener(() => CheckAnswer(index));
        }
    }

    void CheckAnswer(int index)
    {
        if (index == questions[currentQuestionIndex].correctAnswerIndex)
        {
            Debug.Log("Bonne réponse");
            ChangeButtonColor(answerButtons[index], Color.green); // vert pour la bonne réponse
        }
        else
        {
            Debug.Log("Mauvaise réponse");
            ChangeButtonColor(answerButtons[index], Color.red); // rouge pour la mauvaise réponse
        }
    }

    void ChangeButtonColor(Button button, Color color)
    {
        ColorBlock colors = button.colors;
        colors.normalColor = color;
        colors.highlightedColor = color;
        colors.pressedColor = color;
        button.colors = colors;
    }

    void ResetButtonColors()
    {
        foreach (Button btn in answerButtons)
        {
            ColorBlock colors = btn.colors;
            colors.normalColor = Color.white;
            colors.highlightedColor = Color.white;
            colors.pressedColor = Color.white;
            btn.colors = colors;
        }
    }

    void NextQuestion()
    {
        currentQuestionIndex++;
        LoadQuestion();
    }
}
